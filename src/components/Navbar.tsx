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
        transition={{ duration: 0.55 }}
        className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'py-2 px-2 sm:px-4 lg:px-6' : 'py-2.5 sm:py-3.5 px-2.5 sm:px-5 lg:px-8'
        }`}
      >
        <div className="w-full glass-box rounded-2xl px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <a href="/#hero" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gray-600 border border-gray-600 flex items-center justify-center overflow-hidden shadow-md group-hover:scale-105 transition-transform shrink-0">
              {site.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.logoUrl}
                  alt={site.brandName}
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
                  <path d="M6 10.5L18 5L30 10.5L18 16L6 10.5Z" fill="#ffc808" />
                  <path d="M14.5 16.5L18 18V31L14.5 29V16.5Z" fill="#ffffff" />
                  <path d="M21.5 16.5L18 18V31L21.5 29V16.5Z" fill="#ffc808" fillOpacity="0.85" />
                </svg>
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-sm sm:text-lg font-black text-zinc-950 tracking-tight truncate">
                  {site.brandName}
                </span>
                <span className="text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded-lg bg-gray-600 text-[#ffc808] shrink-0">
                  {site.brandEn}
                </span>
              </div>
              <span className="text-[11px] text-zinc-700 hidden xl:block font-medium truncate">
                {site.brandTagline}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.openInNewTab ? '_blank' : undefined}
                rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                className="px-3 py-2 rounded-2xl text-xs xl:text-sm font-bold text-zinc-800 hover:text-[#ffc808] hover:bg-gray-600 transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${site.officePhone1}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-extrabold text-zinc-950 bg-white/75 border border-zinc-400/60 hover:border-zinc-950 transition-all"
            >
              <span className="w-5 h-5 rounded-lg bg-gray-600 text-[#ffc808] flex items-center justify-center">
                <PhoneCall className="w-3 h-3" />
              </span>
              <span>{toPersianDigits(site.officePhone1)}</span>
            </a>
            <a
              href="/#contact"
              className="group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black bg-gray-600 text-[#ffc808] shadow-md hover:bg-gray-700 transition-all whitespace-nowrap"
            >
              <span>دریافت مشاوره و استعلام قیمت</span>
              <ArrowUpLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-2 md:hidden shrink-0">
            <a
              href="/#contact"
              className="px-3 py-2 rounded-2xl text-[11px] font-black bg-gray-600 text-[#ffc808] whitespace-nowrap"
            >
              استعلام قیمت
            </a>
            <button
              type="button"
              aria-label="منوی موبایل"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-2xl bg-gray-600 text-[#ffc808] flex items-center justify-center shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-2.5 top-[72px] z-50 md:hidden glass-box border-2 border-gray-600 shadow-2xl rounded-2xl p-4 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-black/10 text-zinc-950 font-bold text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-2xl bg-gray-600 flex items-center justify-center text-[#ffc808]">
                      <Compass className="w-4 h-4" />
                    </span>
                    <span>{link.label}</span>
                  </div>
                  <ArrowUpLeft className="w-4 h-4 text-zinc-700" />
                </a>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-400/50 grid grid-cols-1 gap-2.5">
              <a
                href={`tel:${site.salesPhone1}`}
                className="w-full py-3 px-4 rounded-2xl bg-white/80 border border-zinc-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                <span className="w-6 h-6 rounded-lg bg-gray-600 text-[#ffc808] flex items-center justify-center">
                  <PhoneCall className="w-3.5 h-3.5" />
                </span>
                <span>تماس مستقیم فروش: {toPersianDigits(site.salesPhone1)}</span>
              </a>
              <a
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-2xl bg-gray-600 hover:bg-gray-700 text-[#ffc808] font-black text-sm flex items-center justify-center gap-2 shadow-md"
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

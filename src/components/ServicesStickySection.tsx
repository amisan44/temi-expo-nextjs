"use client";

import React from "react";
import {
  StickyServicesStack,
  type ServiceStackItem,
} from "@/components/ui/sticky-services-stack";
import { TEMI_SERVICES } from "@/data/mockWordpressData";
import {
  AutoCadServiceSvg,
  Rotating3dBoothServiceSvg,
  LiveHallSupportServiceSvg,
} from "./ServiceMotionSvgs";

const SERVICE_META: Record<
  string,
  {
    indexLabel: string;
    category: string;
    highlights: string[];
    preview: React.ReactNode;
  }
> = {
  "booth-design": {
    indexLabel: "۰۱",
    category: "طراحی سه‌بعدی و مهندسی",
    highlights: [
      "ایده‌پردازی منطبق با هویت بصری برند",
      "رندرینگ ۳۶۰ درجه پیش از ساخت",
      "نقشه‌های دقیق اجرایی و اتوکد",
    ],
    preview: <AutoCadServiceSvg />,
  },
  "booth-build-exec": {
    indexLabel: "۰۲",
    category: "تولید کارگاهی و نصب مستقیم",
    highlights: [
      "کارگاه ساخت اختصاصی بدون واسطه",
      "متریال استاندارد و سازه ایمن",
      "نصب منظم و تحویل به‌موقع غرفه",
    ],
    preview: <Rotating3dBoothServiceSvg />,
  },
  "booth-supervision": {
    indexLabel: "۰۳",
    category: "نظارت فنی و پشتیبانی سالن",
    highlights: [
      "پشتیبانی مستمر در تمام روزهای نمایشگاه",
      "کنترل کیفیت نورپردازی، برق و تجهیزات",
      "جمع‌آوری و تخلیه اصولی پس از اختتامیه",
    ],
    preview: <LiveHallSupportServiceSvg />,
  },
};

export const ServicesStickySection: React.FC = () => {
  const stackItems: ServiceStackItem[] = TEMI_SERVICES.map((service, idx) => {
    const meta = SERVICE_META[service.id];
    return {
      id: service.id,
      indexLabel: meta?.indexLabel ?? `۰${idx + 1}`,
      category: meta?.category ?? "خدمات غرفه‌سازی",
      headline: service.title,
      description: service.description,
      highlights: meta?.highlights,
      customPreview: meta?.preview,
    };
  });

  return (
    <StickyServicesStack
      id="services"
      theme="light"
      sectionEyebrow="خدمات تخصصی ما"
      sectionTitle={
        <>
          خدمات غرفه‌سازی{' '}
          <span className="inline-block bg-gray-600 text-[#ffc808] px-3 py-0.5 rounded-2xl">
            تمی اکسپو
          </span>
        </>
      }
      sectionIntro="از ایده‌پردازی و طراحی سه‌بعدی تا تولید مستقیم در کارگاه اختصاصی و پشتیبانی کامل در سالن نمایشگاه."
      ctaLabel="دریافت مشاوره و استعلام قیمت"
      ctaHref="#contact"
      items={stackItems}
      enableStackDimming={true}
      animatePreviews={true}
    />
  );
};

export default ServicesStickySection;

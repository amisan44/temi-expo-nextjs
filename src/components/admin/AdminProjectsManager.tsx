"use client";

import React, { useState } from "react";
import {
  Plus,
  Save,
  Trash2,
  Edit3,
  Upload,
  ExternalLink,
  Building2,
  MapPin,
  Maximize2,
  Layers,
  X,
} from "lucide-react";
import { PortfolioProjectDTO } from "@/lib/types";

interface AdminProjectsManagerProps {
  projects: PortfolioProjectDTO[];
  setProjects: React.Dispatch<React.SetStateAction<PortfolioProjectDTO[]>>;
  showToast: (type: "ok" | "err", msg: string) => void;
}

const EMPTY_PROJECT_FORM = {
  id: 0,
  title: "",
  slug: "",
  clientBrand: "",
  exhibitionName: "",
  boothType: "غرفه اختصاصی",
  locationScope: "iran" as "iran" | "international",
  city: "",
  boothArea: "",
  servicesText: "",
  description: "",
  featuredImage: "",
  galleryImages: [] as string[],
  sortOrder: 1,
  isActive: true,
};

export const AdminProjectsManager: React.FC<AdminProjectsManagerProps> = ({
  projects,
  setProjects,
  showToast,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_PROJECT_FORM);

  const openCreateForm = () => {
    setForm({
      ...EMPTY_PROJECT_FORM,
      sortOrder: projects.length + 1,
    });
    setFormOpen(true);
  };

  const openEditForm = (proj: PortfolioProjectDTO) => {
    setForm({
      id: proj.id,
      title: proj.title,
      slug: proj.slug,
      clientBrand: proj.clientBrand,
      exhibitionName: proj.exhibitionName,
      boothType: proj.boothType,
      locationScope: proj.locationScope,
      city: proj.city,
      boothArea: proj.boothArea,
      servicesText: proj.servicesProvided.join("\n"),
      description: proj.description,
      featuredImage: proj.featuredImage,
      galleryImages: proj.galleryImages || [],
      sortOrder: proj.sortOrder,
      isActive: proj.isActive,
    });
    setFormOpen(true);
  };

  const handleFeaturedImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast("err", "حجم تصویر شاخص باید کمتر از ۲.۵ مگابایت باشد.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, featuredImage: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (file.size > 2 * 1024 * 1024) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setForm((prev) => ({
            ...prev,
            galleryImages: [...prev.galleryImages, reader.result as string],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        id: form.id || undefined,
        title: form.title.trim() || `غرفه نمایشگاهی ${form.clientBrand.trim()}`,
        slug: form.slug.trim(),
        clientBrand: form.clientBrand.trim(),
        exhibitionName: form.exhibitionName.trim(),
        boothType: form.boothType.trim(),
        locationScope: form.locationScope,
        city: form.city.trim(),
        boothArea: form.boothArea.trim(),
        servicesProvided: form.servicesText
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean),
        description: form.description.trim(),
        featuredImage: form.featuredImage.trim() || "/images/ecowat/ecowat-6.webp",
        galleryImages: form.galleryImages,
        sortOrder: form.sortOrder,
        isActive: form.isActive,
      };

      const res = await fetch("/api/sec-gw/projects", {
        method: form.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("err", data.error || "خطا در ذخیره نمونه پروژه.");
      } else {
        setProjects(data.projects);
        setFormOpen(false);
        showToast(
          "ok",
          form.id
            ? "نمونه پروژه با موفقیت بروزرسانی شد."
            : "نمونه پروژه جدید ثبت شد و صفحه اختصاصی آن ساخته شد.",
        );
      }
    } catch {
      showToast("err", "خطا در ارتباط با سرور.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/sec-gw/projects?id=${id}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok && data.projects) {
      setProjects(data.projects);
      showToast("ok", "نمونه پروژه حذف شد.");
    }
  };

  return (
    <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-white">
            مدیریت نمونه پروژه‌های غرفه‌سازی (پورتفولیو)
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            هر نمونه کار علاوه بر نمایش در گالری سه‌بعدی صفحه اصلی، یک صفحه اختصاصی مستقل در مسیر{" "}
            <code dir="ltr">/projects/[slug]</code> دارد.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="px-5 py-2.5 rounded-xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>افزودن نمونه پروژه جدید</span>
        </button>
      </div>

      {/* فرم افزودن / ویرایش نمونه کار با تمام ۸ فیلد درخواستی */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6 rounded-2xl bg-[#ffc808]/[0.06] border border-[#ffc808]/35 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-sm sm:text-base font-black text-[#ffc808]">
              {form.id ? "ویرایش نمونه پروژه" : "ثبت نمونه پروژه جدید"}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="p-1.5 rounded-lg bg-white/10 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* ۱. برند کارفرما */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۱. برند کارفرما *
              </label>
              <input
                type="text"
                required
                value={form.clientBrand}
                onChange={(e) => setForm({ ...form, clientBrand: e.target.value })}
                placeholder="مثلاً: صنایع روشنایی اکووات (ECOWAT)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
            </div>

            {/* ۲. نام نمایشگاه */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۲. نام نمایشگاه *
              </label>
              <input
                type="text"
                required
                value={form.exhibitionName}
                onChange={(e) => setForm({ ...form, exhibitionName: e.target.value })}
                placeholder="مثلاً: نمایشگاه بین‌المللی صنعت برق تهران"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
            </div>

            {/* ۳. نوع غرفه */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۳. نوع غرفه *
              </label>
              <input
                type="text"
                required
                list="booth-types-list"
                value={form.boothType}
                onChange={(e) => setForm({ ...form, boothType: e.target.value })}
                placeholder="غرفه اختصاصی / دوطبقه / مدولار سفارشی"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
              <datalist id="booth-types-list">
                <option value="غرفه اختصاصی" />
                <option value="غرفه دوطبقه اختصاصی" />
                <option value="غرفه مدولار سفارشی" />
                <option value="پاویون نمایشگاهی" />
              </datalist>
            </div>

            {/* ۴. موقعیت ایران / خارج از ایران */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۴. موقعیت (ایران / خارج از ایران) *
              </label>
              <select
                value={form.locationScope}
                onChange={(e) =>
                  setForm({
                    ...form,
                    locationScope: e.target.value as "iran" | "international",
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111116] border border-white/15 text-xs text-white"
              >
                <option value="iran">ایران (نمایشگاه‌های داخلی)</option>
                <option value="international">خارج از ایران (نمایشگاه‌های بین‌المللی)</option>
              </select>
            </div>

            {/* ۵. شهر */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۵. شهر محل برگزاری *
              </label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="مثلاً: تهران، اصفهان، مشهد، دبی، استانبول، فرانکفورت..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
            </div>

            {/* ۶. متراژ غرفه */}
            <div>
              <label className="block text-xs font-bold text-zinc-200 mb-1">
                ۶. متراژ غرفه *
              </label>
              <input
                type="text"
                required
                value={form.boothArea}
                onChange={(e) => setForm({ ...form, boothArea: e.target.value })}
                placeholder="مثلاً: ۱۴۴ مترمربع"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
            </div>

            {/* عنوان نمایشی و آدرس اختصاصی صفحه (Slug) */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">
                عنوان صفحه نمونه کار (اختیاری — اگر خالی باشد از نام برند ساخته می‌شود)
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="مثلاً: غرفه اختصاصی صنایع روشنایی اکووات"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">
                نامک آدرس صفحه (Slug — اختیاری، انگلیسی یا فارسی)
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="ecowat-tehran-booth"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-left text-white"
              />
            </div>
          </div>

          {/* ۷. خدمات انجام‌شده */}
          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-1">
              ۷. خدمات انجام‌شده (هر خدمت را در یک خط بنویسید)
            </label>
            <textarea
              rows={3}
              value={form.servicesText}
              onChange={(e) => setForm({ ...form, servicesText: e.target.value })}
              placeholder={"طراحی سه‌بعدی و رندرینگ کامل\nساخت سازه در کارگاه اختصاصی\nنصب، نورپردازی و پشتیبانی در طول نمایشگاه"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white leading-6"
            />
          </div>

          {/* ۸. توضیحات کامل پروژه */}
          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-1">
              ۸. توضیحات کامل نمونه پروژه *
            </label>
            <textarea
              rows={4}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="شرح ایده طراحی، متریال مصرفی، چالش‌های اجرایی و نتیجه نهایی پروژه..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white leading-7"
            />
          </div>

          {/* تصویر شاخص + گالری تصاویر */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#ffc808]">
                تصویر اصلی غرفه (نمایش در گالری سه‌بعدی و بالای صفحه پروژه)
              </label>
              <div className="flex items-center gap-3">
                {form.featuredImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.featuredImage}
                    alt="Preview"
                    className="w-20 h-14 rounded-xl object-cover border border-white/15 shrink-0"
                  />
                )}
                <div className="flex-1 space-y-2">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>آپلود عکس اصلی از سیستم</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFeaturedImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={form.featuredImage}
                    onChange={(e) => setForm({ ...form, featuredImage: e.target.value })}
                    placeholder="یا آدرس تصویر مثلاً /images/ecowat/ecowat-6.webp"
                    className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#ffc808]">
                تصاویر تکمیلی گالری صفحه نمونه کار (اختیاری)
              </label>
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-zinc-200 text-xs font-bold hover:border-[#ffc808]/50">
                <Upload className="w-3.5 h-3.5 text-[#ffc808]" />
                <span>افزودن چند تصویر به گالری</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryUpload}
                  className="hidden"
                />
              </label>
              {form.galleryImages.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {form.galleryImages.map((img, i) => (
                    <div key={i} className="relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`Gallery ${i}`}
                        className="w-14 h-10 rounded-lg object-cover border border-white/15"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            galleryImages: prev.galleryImages.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px]"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-zinc-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="accent-[#ffc808] w-4 h-4"
              />
              <span>نمایش فعال در سایت</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold text-zinc-200"
              >
                انصراف
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#ffc808] hover:bg-[#ffd235] disabled:opacity-60 text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold inline-flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "در حال ذخیره..." : "ذخیره نمونه پروژه"}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* لیست پروژه‌های ثبت‌شده */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="rounded-2xl bg-black/45 border border-white/10 p-4 flex gap-3.5 items-start"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={proj.featuredImage}
              alt={proj.title}
              className="w-24 h-20 rounded-xl object-cover border border-white/10 shrink-0 bg-[#121218]"
            />

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-black text-white truncate">
                  {proj.title}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                    proj.isActive
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-zinc-700/40 text-zinc-400"
                  }`}
                >
                  {proj.isActive ? "فعال" : "مخفی"}
                </span>
              </div>

              <div className="text-[11px] text-[#ffc808] font-bold truncate">
                {proj.exhibitionName}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-300">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-[#ffc808]" />
                  {proj.clientBrand}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#ffc808]" />
                  {proj.locationScope === "international" ? "خارج از ایران" : "ایران"} · {proj.city}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-[#ffc808]" />
                  {proj.boothArea}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3 h-3 text-[#ffc808]" />
                  {proj.boothType}
                </span>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditForm(proj)}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>ویرایش</span>
                </button>

                <a
                  href={`/projects/${proj.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#ffc808]/15 text-[#ffc808] hover:bg-[#ffc808] hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1 transition-colors"
                >
                  <span>مشاهده صفحه</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => handleDelete(proj.id)}
                  className="p-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/30 text-red-300 mr-auto transition-colors"
                  title="حذف نمونه کار"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

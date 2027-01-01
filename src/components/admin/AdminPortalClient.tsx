"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  Lock,
  LogOut,
  Settings,
  Menu as MenuIcon,
  Globe,
  Users,
  KeyRound,
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  Copy,
  Check,
  Phone,
  Building2,
  Calendar,
  Maximize2,
  MapPin,
  Briefcase,
} from 'lucide-react';
import {
  ConsultationLeadDTO,
  NavMenuItemDTO,
  PageSeoDTO,
  PortfolioProjectDTO,
  SiteSettingsDTO,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_ABOUT_INNER_IMAGES,
  DEFAULT_ABOUT_OUTER_IMAGES,
  DEFAULT_INTERNATIONAL_IMAGES,
} from '@/lib/types';
import { AdminProjectsManager } from './AdminProjectsManager';

interface AdminPortalClientProps {
  portalSlug: string;
  initialAuthenticated: boolean;
  initialUsername?: string;
}

type AdminTab = 'leads' | 'projects' | 'settings' | 'menus' | 'seo' | 'security';

export const AdminPortalClient: React.FC<AdminPortalClientProps> = ({
  portalSlug,
  initialAuthenticated,
  initialUsername,
}) => {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminUsername, setAdminUsername] = useState(initialUsername || 'مدیر');
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');

  // Login states
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [trapField, setTrapField] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const showToast = (type: 'ok' | 'err', msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3800);
  };

  // Data states
  const [loadingData, setLoadingData] = useState(false);
  const [settings, setSettings] = useState<SiteSettingsDTO>(DEFAULT_SITE_SETTINGS);
  const [menus, setMenus] = useState<NavMenuItemDTO[]>([]);
  const [seoPages, setSeoPages] = useState<PageSeoDTO[]>([]);
  const [selectedSeoIdx, setSelectedSeoIdx] = useState<number>(0);
  const [leads, setLeads] = useState<ConsultationLeadDTO[]>([]);
  const [projects, setProjects] = useState<PortfolioProjectDTO[]>([]);
  const [leadFilter, setLeadFilter] = useState<'all' | 'new' | 'contacted' | 'quoted' | 'archived'>('all');
  const [copiedPhoneId, setCopiedPhoneId] = useState<number | null>(null);

  // New Menu Form
  const [newMenu, setNewMenu] = useState({ label: '', href: '#', openInNewTab: false });
  const [newInnerImgUrl, setNewInnerImgUrl] = useState('');
  const [newOuterImgUrl, setNewOuterImgUrl] = useState('');
  const [newIntlImgUrl, setNewIntlImgUrl] = useState('');

  // New SEO Page Form modal/box
  const [addingSeoPage, setAddingSeoPage] = useState(false);
  const [newSeoForm, setNewSeoForm] = useState({
    pagePath: '/new-page',
    pageLabel: 'صفحه جدید',
    metaTitle: '',
    metaDescription: '',
  });

  // Security password update
  const [secForm, setSecForm] = useState({
    newUsername: initialUsername || 'temi_admin',
    currentPassword: '',
    newPassword: '',
  });

  const loadAllAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [setRes, menuRes, seoRes, leadRes, projRes] = await Promise.all([
        fetch('/api/sec-gw/settings'),
        fetch('/api/sec-gw/menus'),
        fetch('/api/sec-gw/seo'),
        fetch('/api/sec-gw/leads'),
        fetch('/api/sec-gw/projects'),
      ]);

      if (setRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const [setJson, menuJson, seoJson, leadJson, projJson] = await Promise.all([
        setRes.json(),
        menuRes.json(),
        seoRes.json(),
        leadRes.json(),
        projRes.json(),
      ]);

      if (setJson.settings) setSettings(setJson.settings);
      if (menuJson.menus) setMenus(menuJson.menus);
      if (seoJson.pages) setSeoPages(seoJson.pages);
      if (leadJson.leads) setLeads(leadJson.leads);
      if (projJson.projects) setProjects(projJson.projects);
    } catch {
      showToast('err', 'خطا در دریافت اطلاعات از دیتابیس MySQL.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadAllAdminData();
    }
  }, [authenticated, loadAllAdminData]);

  /* ---------------- ورود امن به پنل ---------------- */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch('/api/sec-gw/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portalSlug,
          username: loginUser,
          password: loginPass,
          trap_field: trapField,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || 'خطا در ورود به پنل.');
      } else {
        setAdminUsername(data.username || loginUser);
        setSecForm((prev) => ({ ...prev, newUsername: data.username || loginUser }));
        setAuthenticated(true);
        setLoginPass('');
      }
    } catch {
      setLoginError('خطا در ارتباط با سرور.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/sec-gw/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  /* ---------------- آپلود تصویر لوگو / فاوآیکون / پس‌زمینه معرفی به Base64 DataURI پایدار در MySQL ---------------- */
  const handleImageFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'logoUrl' | 'faviconUrl' | 'aboutBackdropUrl',
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast('err', 'حجم فایل تصویر باید کمتر از ۲.۵ مگابایت باشد.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSettings((prev) => ({ ...prev, [field]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  /* ---------------- آپلود چندتایی تصاویر دایره‌های چرخشی معرفی و غرفه‌های خارجی بین‌المللی ---------------- */
  const handleAboutRingFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    ringField: 'aboutInnerImages' | 'aboutOuterImages' | 'internationalImages',
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    files.forEach((file) => {
      if (file.size > 2 * 1024 * 1024) {
        showToast('err', `فایل ${file.name} بزرگ‌تر از ۲ مگابایت است.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUri = reader.result;
          setSettings((prev) => ({
            ...prev,
            [ringField]: [...(prev[ringField] || []), dataUri],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddAboutRingUrl = (
    ringField: 'aboutInnerImages' | 'aboutOuterImages' | 'internationalImages',
    rawUrl: string,
    clearFn: () => void,
  ) => {
    const clean = rawUrl.trim();
    if (!clean) return;
    setSettings((prev) => ({
      ...prev,
      [ringField]: [...(prev[ringField] || []), clean],
    }));
    clearFn();
  };

  const handleRemoveAboutRingImage = (
    ringField: 'aboutInnerImages' | 'aboutOuterImages' | 'internationalImages',
    idx: number,
  ) => {
    setSettings((prev) => ({
      ...prev,
      [ringField]: (prev[ringField] || []).filter((_, i) => i !== idx),
    }));
  };

  /* ---------------- ذخیره تنظیمات کلی، لوگو، فاوآیکون، تلفن و شبکه‌های اجتماعی ---------------- */
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/sec-gw/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'خطا در ذخیره تنظیمات.');
      } else {
        setSettings(data.settings);
        showToast('ok', 'تنظیمات برند، لوگو، فاوآیکون، تلفن‌ها و شبکه‌های اجتماعی ذخیره و روی کل سایت اعمال شد.');
      }
    } catch {
      showToast('err', 'خطا در ارتباط با سرور.');
    }
  };

  /* ---------------- مدیریت منوها (افزودن، جابه‌جایی ترتیب و ذخیره) ---------------- */
  const moveMenu = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= menus.length) return;
    const copy = [...menus];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setMenus(copy.map((item, idx) => ({ ...item, sortOrder: idx + 1 })));
  };

  const handleSaveMenusOrder = async () => {
    try {
      const res = await fetch('/api/sec-gw/menus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ menus }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'خطا در ذخیره منوها.');
      } else {
        setMenus(data.menus);
        showToast('ok', 'چیدمان و تغییرات منوها با موفقیت در دیتابیس ذخیره شد.');
      }
    } catch {
      showToast('err', 'خطا در ذخیره منوها.');
    }
  };

  const handleAddMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenu.label.trim() || !newMenu.href.trim()) return;
    try {
      const res = await fetch('/api/sec-gw/menus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMenu),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'خطا در افزودن منو.');
      } else {
        setMenus(data.menus);
        setNewMenu({ label: '', href: '#', openInNewTab: false });
        showToast('ok', 'منوی جدید اضافه شد.');
      }
    } catch {
      showToast('err', 'خطا در افزودن منو.');
    }
  };

  const handleDeleteMenu = async (id: number) => {
    const res = await fetch(`/api/sec-gw/menus?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok && data.menus) {
      setMenus(data.menus);
      showToast('ok', 'آیتم منو حذف شد.');
    }
  };

  /* ---------------- مدیریت متاتگ‌ها و اسکیماهای JSON-LD صفحات ---------------- */
  const currentSeo = seoPages[selectedSeoIdx] || null;

  const updateCurrentSeoField = (field: keyof PageSeoDTO, val: string) => {
    setSeoPages((prev) =>
      prev.map((item, idx) => (idx === selectedSeoIdx ? { ...item, [field]: val } : item)),
    );
  };

  const handleSaveSeoPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSeo) return;
    try {
      const res = await fetch('/api/sec-gw/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentSeo),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'خطا در ذخیره تنظیمات سئو.');
      } else {
        setSeoPages(data.pages);
        showToast('ok', `متاتگ‌ها و اسکیمای صفحه «${currentSeo.pagePath}» ذخیره شد.`);
      }
    } catch {
      showToast('err', 'خطا در ارتباط با سرور.');
    }
  };

  const handleCreateNewSeoPage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/sec-gw/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newSeoForm,
          robots: 'index, follow',
          schemaJson: JSON.stringify(
            { '@context': 'https://schema.org', '@type': 'WebPage', name: newSeoForm.metaTitle },
            null,
            2,
          ),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('err', data.error || 'خطا در ثبت صفحه جدید.');
      } else {
        setSeoPages(data.pages);
        setSelectedSeoIdx(data.pages.length - 1);
        setAddingSeoPage(false);
        setNewSeoForm({ pagePath: '/new-page', pageLabel: 'صفحه جدید', metaTitle: '', metaDescription: '' });
        showToast('ok', 'صفحه جدید برای مدیریت متاتگ و اسکیما اضافه شد.');
      }
    } catch {
      showToast('err', 'خطا در ایجاد صفحه سئو.');
    }
  };

  const handleDeleteSeoPage = async (id: number) => {
    const res = await fetch(`/api/sec-gw/seo?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok && data.pages) {
      setSeoPages(data.pages);
      setSelectedSeoIdx(0);
      showToast('ok', 'تنظیمات سئوی صفحه حذف شد.');
    }
  };

  /* ---------------- مدیریت درخواست‌های مشاوره و استعلام هزینه ---------------- */
  const handleUpdateLead = async (lead: ConsultationLeadDTO, newStatus: ConsultationLeadDTO['status'], note?: string) => {
    const res = await fetch('/api/sec-gw/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: lead.id,
        status: newStatus,
        adminNote: note !== undefined ? note : lead.adminNote,
      }),
    });
    const data = await res.json();
    if (res.ok && data.leads) {
      setLeads(data.leads);
      showToast('ok', 'وضعیت درخواست مشاوره بروزرسانی شد.');
    }
  };

  const handleDeleteLead = async (id: number) => {
    const res = await fetch(`/api/sec-gw/leads?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok && data.leads) {
      setLeads(data.leads);
      showToast('ok', 'درخواست حذف شد.');
    }
  };

  /* ---------------- تغییر رمز عبور مدیر ---------------- */
  const handleSaveSecurity = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/sec-gw/auth', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(secForm),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast('err', data.error || 'خطا در تغییر رمز عبور.');
    } else {
      setAdminUsername(data.username);
      setSecForm((prev) => ({ ...prev, currentPassword: '', newPassword: '' }));
      showToast('ok', 'نام کاربری و رمز عبور مدیر با هش امن scrypt بروزرسانی شد.');
    }
  };

  /* ============================================================================
     صفحه ورود امن (در صورت لاگین نبودن)
  ============================================================================ */
  if (!authenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#070709] bg-dark-grid flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-box-gold rounded-3xl p-7 sm:p-9 relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#ffc808] text-[#0b0b0e] flex items-center justify-center shadow-gold">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-white">درگاه امن مدیریت تمی اکسپو</h1>
              <span className="text-xs text-zinc-400">محافظت‌شده با کلید اختصاصی و قفل ضد نفوذ</span>
            </div>
          </div>

          {loginError && (
            <div className="mb-4 p-3.5 rounded-2xl bg-red-500/15 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Honeypot ضد ربات */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={trapField}
              onChange={(e) => setTrapField(e.target.value)}
              className="hidden"
            />

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">نام کاربری مدیر</label>
              <input
                type="text"
                required
                dir="ltr"
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-left text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">رمز عبور</label>
              <input
                type="password"
                required
                dir="ltr"
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 focus:border-[#ffc808] outline-none text-sm text-left text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] disabled:opacity-60 text-[#0b0b0e] font-black text-sm shadow-gold transition-all"
            >
              {loginLoading ? 'در حال بررسی امنیتی...' : 'ورود به پنل مدیریت'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ============================================================================
     داشبورد کامل مدیریت تمی اکسپو
  ============================================================================ */
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const filteredLeads =
    leadFilter === 'all' ? leads : leads.filter((l) => l.status === leadFilter);

  const statusBadge: Record<ConsultationLeadDTO['status'], { label: string; cls: string }> = {
    new: { label: 'جدید (بررسی‌نشده)', cls: 'bg-[#ffc808] text-[#0b0b0e]' },
    contacted: { label: 'تماس گرفته شد', cls: 'bg-sky-500/20 text-sky-300 border border-sky-400/30' },
    quoted: { label: 'پیش‌فاکتور ارسال شد', cls: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' },
    archived: { label: 'بایگانی‌شده', cls: 'bg-zinc-700/40 text-zinc-300 border border-white/10' },
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#070709] text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 max-w-md">
          <div
            className={`px-4 py-3.5 rounded-2xl border shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-bold ${
              toast.type === 'ok'
                ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200'
                : 'bg-red-950/95 border-red-500/50 text-red-200'
            }`}
          >
            {toast.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            )}
            <span>{toast.msg}</span>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#0b0b10]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc808] text-[#0b0b0e] flex items-center justify-center font-black shadow-gold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white">پنل مدیریت اختصاصی تمی اکسپو</span>
                <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                  MySQL Connected
                </span>
              </div>
              <span className="text-[11px] text-zinc-400">کاربر فعال: {adminUsername}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadAllAdminData}
              className="px-3 py-2 rounded-xl glass-pill-dark text-xs font-bold text-zinc-200 hover:text-[#ffc808] inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>بروزرسانی</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl glass-pill-dark text-xs font-bold text-[#ffc808] inline-flex items-center gap-1.5"
            >
              <span>مشاهده سایت</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/35 text-red-200 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-2">
          <button
            type="button"
            onClick={() => setActiveTab('leads')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center justify-between text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'leads'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Users className="w-4 h-4" />
              <span>درخواست‌های مشاوره و استعلام</span>
            </span>
            {newLeadsCount > 0 && (
              <span
                className={`px-2 py-0.5 rounded-2xl text-[11px] font-black ${
                  activeTab === 'leads' ? 'bg-[#0b0b0e] text-[#ffc808]' : 'bg-[#ffc808] text-[#0b0b0e]'
                }`}
              >
                {newLeadsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center justify-between text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'projects'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4" />
              <span>مدیریت نمونه پروژه‌ها</span>
            </span>
            <span
              className={`px-2 py-0.5 rounded-2xl text-[11px] font-black ${
                activeTab === 'projects'
                  ? 'bg-[#0b0b0e] text-[#ffc808]'
                  : 'bg-white/10 text-zinc-200'
              }`}
            >
              {projects.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center gap-2.5 text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'settings'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>تنظیمات سایت، لوگو، تلفن و شبکه‌ها</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('menus')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center gap-2.5 text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'menus'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <MenuIcon className="w-4 h-4" />
            <span>مدیریت و جابه‌جایی منوها</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('seo')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center gap-2.5 text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'seo'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>متاتگ‌ها و اسکیمای صفحات (SEO)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`w-full p-3.5 rounded-2xl text-right flex items-center gap-2.5 text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'security'
                ? 'bg-[#ffc808] text-[#0b0b0e] shadow-gold'
                : 'glass-box text-zinc-200 hover:border-[#ffc808]/40'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>امنیت و تغییر رمز مدیر</span>
          </button>
        </aside>

        {/* Main Panel Content */}
        <section className="lg:col-span-9">
          {/* ================================================================
              تب ۱: لیست کاربران فرم دریافت مشاوره و استعلام هزینه غرفه‌سازی
          ================================================================ */}
          {activeTab === 'leads' && (
            <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    درخواست‌های فرم مشاوره و استعلام هزینه غرفه‌سازی
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    تمامی افرادی که فرم پایین سایت را پر می‌کنند مستقیماً در اینجا ثبت و نمایش داده می‌شوند.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: `همه (${leads.length})` },
                      { id: 'new', label: `جدید (${leads.filter((l) => l.status === 'new').length})` },
                      { id: 'contacted', label: 'تماس‌گرفته‌شده' },
                      { id: 'quoted', label: 'پیش‌فاکتور' },
                      { id: 'archived', label: 'بایگانی' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setLeadFilter(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        leadFilter === f.id
                          ? 'bg-[#ffc808] text-[#0b0b0e]'
                          : 'bg-white/[0.06] text-zinc-300 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredLeads.length === 0 ? (
                <div className="py-14 text-center text-zinc-400 text-sm">
                  هنوز درخواستی در این دسته‌بندی ثبت نشده است.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-2xl bg-black/45 border border-white/10 p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-base font-black text-white">{lead.fullName}</span>
                            <span className={`px-2.5 py-0.5 rounded-2xl text-[11px] font-bold ${statusBadge[lead.status].cls}`}>
                              {statusBadge[lead.status].label}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-zinc-300">
                            {lead.companyName && (
                              <span className="inline-flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5 text-[#ffc808]" />
                                <span>برند/شرکت: {lead.companyName}</span>
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-zinc-400">
                              <Calendar className="w-3.5 h-3.5 text-[#ffc808]" />
                              <span>{new Date(lead.createdAt).toLocaleString('fa-IR')}</span>
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${lead.phone}`}
                            dir="ltr"
                            className="px-3.5 py-2 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-black inline-flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{lead.phone}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(lead.phone);
                              setCopiedPhoneId(lead.id);
                              setTimeout(() => setCopiedPhoneId(null), 2000);
                            }}
                            className="p-2 rounded-xl bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] text-zinc-200 transition-colors"
                            title="کپی شماره تماس"
                          >
                            {copiedPhoneId === lead.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-2 rounded-xl bg-red-500/15 hover:bg-red-500/30 text-red-300 transition-colors"
                            title="حذف درخواست"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white/[0.03] rounded-xl p-3.5 border border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#ffc808] shrink-0" />
                          <div>
                            <div className="text-zinc-400">محل برگزاری:</div>
                            <div className="font-bold text-white mt-0.5">{lead.exhibitionScope || '—'}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-[#ffc808] shrink-0" />
                          <div>
                            <div className="text-zinc-400">نام نمایشگاه:</div>
                            <div className="font-bold text-white mt-0.5">{lead.exhibitionName || '—'}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Maximize2 className="w-4 h-4 text-[#ffc808] shrink-0" />
                          <div>
                            <div className="text-zinc-400">متراژ حدودی غرفه:</div>
                            <div className="font-bold text-white mt-0.5">{lead.boothArea || '—'}</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleUpdateLead(lead, e.target.value as ConsultationLeadDTO['status'])
                          }
                          className="px-3 py-2 rounded-xl bg-[#121218] border border-white/15 text-xs font-bold text-white"
                        >
                          <option value="new">وضعیت: جدید (بررسی‌نشده)</option>
                          <option value="contacted">وضعیت: تماس گرفته شد</option>
                          <option value="quoted">وضعیت: پیش‌فاکتور ارسال شد</option>
                          <option value="archived">وضعیت: بایگانی‌شده</option>
                        </select>

                        <input
                          type="text"
                          defaultValue={lead.adminNote}
                          onBlur={(e) => {
                            if (e.target.value !== lead.adminNote) {
                              handleUpdateLead(lead, lead.status, e.target.value);
                            }
                          }}
                          placeholder="یادداشت کارشناس فروش (با کلیک بیرون کادر خودکار ذخیره می‌شود)..."
                          className="flex-1 px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 focus:border-[#ffc808] outline-none text-xs text-zinc-200"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              تب ۲: تنظیمات لوگو، فاوآیکون، آدرس، تلفن‌ها و ۶ شبکه اجتماعی
          ================================================================ */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="glass-box rounded-3xl p-6 sm:p-8 space-y-8">
              <div className="pb-4 border-b border-white/10">
                <h2 className="text-lg sm:text-xl font-black text-white">
                  تنظیمات هویت بصری، اطلاعات تماس و شبکه‌های اجتماعی
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  هر تغییری در این بخش پس از ذخیره، بلافاصله روی هدر، فوتر، بخش تماس و تب مرورگر کل سایت اعمال می‌شود.
                </p>
              </div>

              {/* بخش لوگو و فاوآیکون */}
              <div className="space-y-4">
                <h3 className="text-sm font-black text-[#ffc808]">۱. لوگوی سایت و فاوآیکون (Favicon)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* لوگو */}
                  <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">لوگوی اصلی سایت (Header & Footer)</span>
                      {settings.logoUrl && (
                        <button
                          type="button"
                          onClick={() => setSettings({ ...settings, logoUrl: '' })}
                          className="text-[11px] text-red-300 hover:underline"
                        >
                          بازگشت به لوگوی پیش‌فرض
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-[#141418] border border-white/15 flex items-center justify-center overflow-hidden shrink-0">
                        {settings.logoUrl ? (
                          <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain p-1" />
                        ) : (
                          <span className="text-[10px] text-zinc-400">پیش‌فرض</span>
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>آپلود تصویر لوگو از سیستم</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageFileSelect(e, 'logoUrl')}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={settings.logoUrl}
                          onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                          placeholder="یا آدرس مستقیم مثلاً /images/logo.png"
                          className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                        />
                      </div>
                    </div>
                  </div>

                  {/* فاوآیکون */}
                  <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">فاوآیکون مرورگر (Favicon)</span>
                      {settings.faviconUrl && (
                        <button
                          type="button"
                          onClick={() => setSettings({ ...settings, faviconUrl: '' })}
                          className="text-[11px] text-red-300 hover:underline"
                        >
                          حذف فاوآیکون سفارشی
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-[#141418] border border-white/15 flex items-center justify-center overflow-hidden shrink-0">
                        {settings.faviconUrl ? (
                          <img src={settings.faviconUrl} alt="Favicon" className="w-8 h-8 object-contain" />
                        ) : (
                          <span className="text-[10px] text-zinc-400">پیش‌فرض</span>
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>آپلود فاوآیکون (PNG / ICO / SVG)</span>
                          <input
                            type="file"
                            accept="image/*,.ico"
                            onChange={(e) => handleImageFileSelect(e, 'faviconUrl')}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={settings.faviconUrl}
                          onChange={(e) => setSettings({ ...settings, faviconUrl: e.target.value })}
                          placeholder="یا آدرس مثلاً /favicon.ico"
                          className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* عناوین برند */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">نام برند (فارسی)</label>
                    <input
                      type="text"
                      value={settings.brandName}
                      onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">نام برند (انگلیسی)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.brandEn}
                      onChange={(e) => setSettings({ ...settings, brandEn: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">نام حقوقی شرکت</label>
                    <input
                      type="text"
                      value={settings.legalName}
                      onChange={(e) => setSettings({ ...settings, legalName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* بخش تلفن‌ها و آدرس */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h3 className="text-sm font-black text-[#ffc808]">۲. شماره‌های تماس و آدرس دفتر مرکزی</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">شماره همراه فروش ۱</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.salesPhone1}
                      onChange={(e) => setSettings({ ...settings, salesPhone1: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">شماره همراه فروش ۲</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.salesPhone2}
                      onChange={(e) => setSettings({ ...settings, salesPhone2: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">تلفن ثابت دفتر ۱ (نمایش در هدر)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.officePhone1}
                      onChange={(e) => setSettings({ ...settings, officePhone1: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">تلفن ثابت دفتر ۲</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.officePhone2}
                      onChange={(e) => setSettings({ ...settings, officePhone2: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">آدرس کامل پستی دفتر مرکزی</label>
                  <textarea
                    rows={2}
                    value={settings.officeAddress}
                    onChange={(e) => setSettings({ ...settings, officeAddress: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs sm:text-sm text-white leading-7"
                  />
                </div>
              </div>

              {/* بخش ۶ شبکه اجتماعی درخواستی */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div>
                  <h3 className="text-sm font-black text-[#ffc808]">
                    ۳. لینک شبکه‌های اجتماعی (تلگرام، اینستاگرام، واتساپ، لینکدین، آپارات، بله)
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    هر شبکه‌ای که لینک داشته باشد به‌صورت خودکار در بخش تماس و فوتر سایت نمایش داده می‌شود (اگر خالی بگذارید مخفی می‌شود).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">تلگرام (Telegram)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialTelegram}
                      onChange={(e) => setSettings({ ...settings, socialTelegram: e.target.value })}
                      placeholder="https://t.me/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">اینستاگرام (Instagram)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialInstagram}
                      onChange={(e) => setSettings({ ...settings, socialInstagram: e.target.value })}
                      placeholder="https://instagram.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">واتساپ (WhatsApp)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialWhatsapp}
                      onChange={(e) => setSettings({ ...settings, socialWhatsapp: e.target.value })}
                      placeholder="https://wa.me/98912..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">لینکدین (LinkedIn)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialLinkedin}
                      onChange={(e) => setSettings({ ...settings, socialLinkedin: e.target.value })}
                      placeholder="https://linkedin.com/company/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">آپارات (Aparat)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialAparat}
                      onChange={(e) => setSettings({ ...settings, socialAparat: e.target.value })}
                      placeholder="https://aparat.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">پیام‌رسان بله (Bale)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={settings.socialBale}
                      onChange={(e) => setSettings({ ...settings, socialBale: e.target.value })}
                      placeholder="https://ble.ir/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                    />
                  </div>
                </div>
              </div>

              {/* بخش ۴: تنظیمات بخش معرفی تمی اکسپو (عکس پس‌زمینه + دایره‌های چرخشی غرفه‌ها) */}
              <div className="space-y-5 pt-5 border-t border-white/10">
                <div>
                  <h3 className="text-sm font-black text-[#ffc808]">
                    ۴. بخش «معرفی تمی اکسپو» (تصویر پس‌زمینه و دایره‌های چرخشی غرفه‌ها هنگام اسکرول)
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    تصویر پس‌زمینه و عکس‌های دو حلقه چرخشی (حلقه داخلی و حلقه بیرونی) که با حرکت اسکرول بزرگ و چرخانده می‌شوند را از این بخش مدیریت کنید.
                  </p>
                </div>

                {/* پس‌زمینه سکشن معرفی */}
                <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">تصویر پس‌زمینه بخش معرفی (Backdrop)</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          aboutBackdropUrl: '/images/rahbar-backdrop.webp',
                        })
                      }
                      className="text-[11px] text-[#ffc808] hover:underline"
                    >
                      بازگردانی به تصویر پیش‌فرض غرفه رهبر
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-36 h-24 rounded-xl bg-[#141418] border border-white/15 overflow-hidden shrink-0">
                      {settings.aboutBackdropUrl && (
                        <img
                          src={settings.aboutBackdropUrl}
                          alt="About Backdrop"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 w-full space-y-2">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>آپلود تصویر پس‌زمینه جدید از سیستم</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageFileSelect(e, 'aboutBackdropUrl')}
                          className="hidden"
                        />
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.aboutBackdropUrl || ''}
                        onChange={(e) =>
                          setSettings({ ...settings, aboutBackdropUrl: e.target.value })
                        }
                        placeholder="/images/rahbar-backdrop.webp"
                        className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                      />
                    </div>
                  </div>
                </div>

                {/* حلقه داخلی و بیرونی عکس‌های دایره‌ای غرفه‌ها */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* حلقه داخلی */}
                  <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">
                        عکس‌های دایره‌ای حلقه داخلی ({(settings.aboutInnerImages || []).length} تصویر)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSettings({
                            ...settings,
                            aboutInnerImages: DEFAULT_ABOUT_INNER_IMAGES,
                          })
                        }
                        className="text-[11px] text-zinc-400 hover:text-[#ffc808]"
                      >
                        بازگردانی پیش‌فرض
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>آپلود یک یا چند عکس غرفه</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleAboutRingFileUpload(e, 'aboutInnerImages')}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={newInnerImgUrl}
                        onChange={(e) => setNewInnerImgUrl(e.target.value)}
                        placeholder="/images/ecowat/ecowat-1.webp"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleAddAboutRingUrl('aboutInnerImages', newInnerImgUrl, () =>
                            setNewInnerImgUrl(''),
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>افزودن</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto pt-1">
                      {(settings.aboutInnerImages || []).map((imgSrc, idx) => (
                        <div
                          key={`inner-${idx}`}
                          className="group relative aspect-square rounded-2xl overflow-hidden border border-[#ffc808]/40 bg-zinc-900"
                        >
                          <img
                            src={imgSrc}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveAboutRingImage('aboutInnerImages', idx)}
                            title="حذف تصویر"
                            className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-300 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* حلقه بیرونی */}
                  <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">
                        عکس‌های دایره‌ای حلقه بیرونی ({(settings.aboutOuterImages || []).length} تصویر)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSettings({
                            ...settings,
                            aboutOuterImages: DEFAULT_ABOUT_OUTER_IMAGES,
                          })
                        }
                        className="text-[11px] text-zinc-400 hover:text-[#ffc808]"
                      >
                        بازگردانی پیش‌فرض
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>آپلود یک یا چند عکس غرفه</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleAboutRingFileUpload(e, 'aboutOuterImages')}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={newOuterImgUrl}
                        onChange={(e) => setNewOuterImgUrl(e.target.value)}
                        placeholder="/renders/render-05.webp"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleAddAboutRingUrl('aboutOuterImages', newOuterImgUrl, () =>
                            setNewOuterImgUrl(''),
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>افزودن</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto pt-1">
                      {(settings.aboutOuterImages || []).map((imgSrc, idx) => (
                        <div
                          key={`outer-${idx}`}
                          className="group relative aspect-square rounded-2xl overflow-hidden border border-[#ffc808]/40 bg-zinc-900"
                        >
                          <img
                            src={imgSrc}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveAboutRingImage('aboutOuterImages', idx)}
                            title="حذف تصویر"
                            className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-300 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* بخش ۵: مدیریت تصاویر غرفه‌های خارجی در بخش بین‌المللی (EdgeBlurMarqueeHero) */}
              <div className="space-y-4 pt-5 border-t border-white/10">
                <div>
                  <h3 className="text-sm font-black text-[#ffc808]">
                    ۵. بخش «غرفه‌سازی در نمایشگاه‌های بین‌المللی خارج از کشور» (عکس‌های متحرک سه‌ردیفه غرفه‌های خارجی)
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    تصاویر غرفه‌های کارشده در خارج از کشور که در ۳ ردیف روان با افکت محوشدگی لبه‌ها نمایش داده می‌شوند را از اینجا آپلود، حذف یا ویرایش کنید. (همچنین عکس‌های پروژه‌هایی که در تب «نمونه پروژه‌ها» موقعیت آن‌ها «خارج از ایران» باشد نیز به صورت خودکار به این بخش اضافه می‌شوند.)
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">
                      لیست تصاویر اختصاصی غرفه‌های خارجی ({(settings.internationalImages || []).length} تصویر)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          internationalImages: DEFAULT_INTERNATIONAL_IMAGES,
                        })
                      }
                      className="text-[11px] text-zinc-400 hover:text-[#ffc808]"
                    >
                      بازگردانی تصاویر پیش‌فرض بین‌المللی
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>آپلود یک یا چند عکس غرفه خارجی</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleAboutRingFileUpload(e, 'internationalImages')}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={newIntlImgUrl}
                      onChange={(e) => setNewIntlImgUrl(e.target.value)}
                      placeholder="/images/project-frankfurt.jpg"
                      className="flex-1 px-3 py-2 rounded-2xl bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleAddAboutRingUrl('internationalImages', newIntlImgUrl, () =>
                          setNewIntlImgUrl(''),
                        )
                      }
                      className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>افزودن لینک عکس</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 max-h-56 overflow-y-auto pt-1">
                    {(settings.internationalImages || []).map((imgSrc, idx) => (
                      <div
                        key={`intl-${idx}`}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#ffc808]/40 bg-zinc-900"
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveAboutRingImage('internationalImages', idx)}
                          title="حذف تصویر"
                          className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-300 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm shadow-gold inline-flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>ذخیره و اعمال تنظیمات روی کل سایت</span>
                </button>
              </div>
            </form>
          )}

          {/* ================================================================
              تب ۳: مدیریت منوها (افزودن منوی جدید + جابه‌جایی بالا/پایین)
          ================================================================ */}
          {activeTab === 'menus' && (
            <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-7">
              <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">مدیریت و چیدمان منوهای سایت</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    منوها را با دکمه‌های بالا/پایین جابه‌جا کنید، ویرایش نمایید یا منوی تازه تعریف کنید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveMenusOrder}
                  className="px-5 py-2.5 rounded-xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold inline-flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>ذخیره چیدمان و تغییرات منوها</span>
                </button>
              </div>

              {/* فرم افزودن منوی تازه */}
              <form
                onSubmit={handleAddMenu}
                className="p-4 sm:p-5 rounded-2xl bg-[#ffc808]/[0.07] border border-[#ffc808]/30 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
              >
                <div className="sm:col-span-4">
                  <label className="block text-xs font-bold text-[#ffc808] mb-1">عنوان منوی جدید</label>
                  <input
                    type="text"
                    required
                    value={newMenu.label}
                    onChange={(e) => setNewMenu({ ...newMenu, label: e.target.value })}
                    placeholder="مثلاً: کاتالوگ غرفه‌سازی"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-xs font-bold text-[#ffc808] mb-1">لینک یا سکشن مقصد</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={newMenu.href}
                    onChange={(e) => setNewMenu({ ...newMenu, href: e.target.value })}
                    placeholder="#contact یا /blog"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-left text-white"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center gap-2 pb-2">
                  <input
                    id="newTabCheck"
                    type="checkbox"
                    checked={newMenu.openInNewTab}
                    onChange={(e) => setNewMenu({ ...newMenu, openInNewTab: e.target.checked })}
                    className="accent-[#ffc808] w-4 h-4"
                  />
                  <label htmlFor="newTabCheck" className="text-xs text-zinc-200 cursor-pointer">
                    تب جدید
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-3 rounded-xl bg-[#ffc808] text-[#0b0b0e] font-black text-xs inline-flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>افزودن منو</span>
                  </button>
                </div>
              </form>

              {/* لیست منوهای فعلی با قابلیت جابه‌جایی */}
              <div className="space-y-2.5">
                {menus.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-black/45 border border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                  >
                    <div className="sm:col-span-2 flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveMenu(idx, -1)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] disabled:opacity-30 transition-colors"
                        title="انتقال به بالا"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === menus.length - 1}
                        onClick={() => moveMenu(idx, 1)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-[#ffc808] hover:text-[#0b0b0e] disabled:opacity-30 transition-colors"
                        title="انتقال به پایین"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-zinc-400 mr-1">#{idx + 1}</span>
                    </div>

                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMenus((prev) =>
                            prev.map((m, i) => (i === idx ? { ...m, label: val } : m)),
                          );
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-bold text-white"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <input
                        type="text"
                        dir="ltr"
                        value={item.href}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMenus((prev) =>
                            prev.map((m, i) => (i === idx ? { ...m, href: val } : m)),
                          );
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs text-left text-zinc-200"
                      />
                    </div>

                    <div className="sm:col-span-3 flex items-center justify-end gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.isActive}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setMenus((prev) =>
                              prev.map((m, i) => (i === idx ? { ...m, isActive: checked } : m)),
                            );
                          }}
                          className="accent-[#ffc808]"
                        />
                        <span>فعال</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleDeleteMenu(item.id)}
                        className="p-2 rounded-xl bg-red-500/15 hover:bg-red-500/30 text-red-300 transition-colors"
                        title="حذف منو"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================
              تب ۴: تنظیمات متاتگ‌ها و اسکیماهای JSON-LD برای همه صفحات
          ================================================================ */}
          {activeTab === 'seo' && (
            <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    مدیریت متاتگ‌ها و اسکیماهای سئو (Schema JSON-LD) برای همه صفحات
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    هر مسیر/صفحه از سایت را انتخاب کرده و عنوان سئو، توضیحات متا، تگ‌های OpenGraph و کد اسکیمای آن را تنظیم کنید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddingSeoPage(!addingSeoPage)}
                  className="px-4 py-2 rounded-xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] text-xs font-bold hover:bg-[#ffc808] hover:text-[#0b0b0e] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>تعریف مسیر صفحه جدید</span>
                </button>
              </div>

              {addingSeoPage && (
                <form
                  onSubmit={handleCreateNewSeoPage}
                  className="p-5 rounded-2xl bg-[#ffc808]/[0.07] border border-[#ffc808]/35 space-y-3"
                >
                  <div className="text-xs font-black text-[#ffc808]">افزودن مسیر جدید برای تنظیم متاتگ و اسکیما</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      dir="ltr"
                      value={newSeoForm.pagePath}
                      onChange={(e) => setNewSeoForm({ ...newSeoForm, pagePath: e.target.value })}
                      placeholder="/exhibition-stand-mashhad"
                      className="px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-left text-white"
                    />
                    <input
                      type="text"
                      required
                      value={newSeoForm.pageLabel}
                      onChange={(e) => setNewSeoForm({ ...newSeoForm, pageLabel: e.target.value })}
                      placeholder="نام نمایشی صفحه (مثلاً غرفه‌سازی مشهد)"
                      className="px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                    />
                    <input
                      type="text"
                      required
                      value={newSeoForm.metaTitle}
                      onChange={(e) => setNewSeoForm({ ...newSeoForm, metaTitle: e.target.value })}
                      placeholder="عنوان سئو (Meta Title)"
                      className="px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                    />
                    <input
                      type="text"
                      required
                      value={newSeoForm.metaDescription}
                      onChange={(e) => setNewSeoForm({ ...newSeoForm, metaDescription: e.target.value })}
                      placeholder="توضیحات متا (Meta Description)"
                      className="px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingSeoPage(false)}
                      className="px-4 py-2 rounded-xl bg-white/10 text-xs font-bold"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#ffc808] text-[#0b0b0e] text-xs font-black"
                    >
                      ایجاد صفحه در لیست سئو
                    </button>
                  </div>
                </form>
              )}

              {/* نوار انتخاب صفحات */}
              <div className="flex flex-wrap gap-2">
                {seoPages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedSeoIdx(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                      selectedSeoIdx === idx
                        ? 'bg-[#ffc808] text-[#0b0b0e] border-[#ffc808]'
                        : 'bg-black/40 text-zinc-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span>{p.pageLabel}</span>
                    <span dir="ltr" className="opacity-75 text-[11px]">
                      ({p.pagePath})
                    </span>
                  </button>
                ))}
              </div>

              {currentSeo && (
                <form onSubmit={handleSaveSeoPage} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">نام نمایشی صفحه در پنل</label>
                      <input
                        type="text"
                        value={currentSeo.pageLabel}
                        onChange={(e) => updateCurrentSeoField('pageLabel', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">مسیر URL صفحه (Page Path)</label>
                      <input
                        type="text"
                        dir="ltr"
                        readOnly={currentSeo.pagePath === '/'}
                        value={currentSeo.pagePath}
                        onChange={(e) => updateCurrentSeoField('pagePath', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-zinc-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">عنوان سئو (Meta Title) *</label>
                    <input
                      type="text"
                      required
                      value={currentSeo.metaTitle}
                      onChange={(e) => updateCurrentSeoField('metaTitle', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs sm:text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">توضیحات متا (Meta Description) *</label>
                    <textarea
                      rows={3}
                      required
                      value={currentSeo.metaDescription}
                      onChange={(e) => updateCurrentSeoField('metaDescription', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs sm:text-sm text-white leading-7"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">کلمات کلیدی (Keywords)</label>
                      <input
                        type="text"
                        value={currentSeo.metaKeywords}
                        onChange={(e) => updateCurrentSeoField('metaKeywords', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">آدرس Canonical</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={currentSeo.canonicalUrl}
                        onChange={(e) => updateCurrentSeoField('canonicalUrl', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">دستور Robots</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={currentSeo.robots}
                        onChange={(e) => updateCurrentSeoField('robots', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">عنوان شبکه‌های اجتماعی (OG Title)</label>
                      <input
                        type="text"
                        value={currentSeo.ogTitle}
                        onChange={(e) => updateCurrentSeoField('ogTitle', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">تصویر پیش‌نمایش (OG Image URL)</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={currentSeo.ogImage}
                        onChange={(e) => updateCurrentSeoField('ogImage', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-[#ffc808]">
                        کد اسکیمای ساختاریافته صفحه (Schema.org JSON-LD)
                      </label>
                      <span className="text-[11px] text-zinc-400">اعتبارسنجی خودکار JSON قبل از ذخیره</span>
                    </div>
                    <textarea
                      rows={11}
                      dir="ltr"
                      value={currentSeo.schemaJson}
                      onChange={(e) => updateCurrentSeoField('schemaJson', e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#090a10] border border-white/15 focus:border-[#ffc808] outline-none text-xs text-left text-emerald-300 leading-6"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {currentSeo.pagePath !== '/' ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteSeoPage(currentSeo.id)}
                        className="px-4 py-2.5 rounded-xl bg-red-500/15 text-red-300 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>حذف این صفحه</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    <button
                      type="submit"
                      className="px-7 py-3.5 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-sm shadow-gold inline-flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>ذخیره متاتگ‌ها و اسکیمای این صفحه</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* ================================================================
              تب نمونه پروژه‌ها (مدیریت کامل پورتفولیو در MySQL)
          ================================================================ */}
          {activeTab === 'projects' && (
            <AdminProjectsManager
              projects={projects}
              setProjects={setProjects}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              تب ۵: امنیت پنل و تغییر نام کاربری / رمز عبور مدیر
          ================================================================ */}
          {activeTab === 'security' && (
            <div className="glass-box rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-white/10">
                <h2 className="text-lg sm:text-xl font-black text-white">تنظیمات امنیتی پنل مدیریت</h2>
                <p className="text-xs text-zinc-400 mt-1">
                  آدرس‌های معمول مانند <code dir="ltr">/admin</code> یا <code dir="ltr">/wp-admin</code> به صورت کامل مسدود و ۴۰۴ هستند و پنل فقط از مسیر مخفی شما باز می‌شود.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#ffc808]/10 border border-[#ffc808]/30 text-xs space-y-1.5">
                <div className="font-black text-[#ffc808]">مسیر مخفی فعلی ورود به پنل شما:</div>
                <div dir="ltr" className="text-left font-bold text-white select-all">
                  /{portalSlug}
                </div>
                <div className="text-zinc-300 pt-1">
                  برای تغییر این آدرس مخفی، کافی است مقدار <code dir="ltr">ADMIN_SECRET_SLUG</code> را در فایل{' '}
                  <code dir="ltr">.env.local</code> تغییر دهید.
                </div>
              </div>

              <form onSubmit={handleSaveSecurity} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">نام کاربری مدیر</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={secForm.newUsername}
                    onChange={(e) => setSecForm({ ...secForm, newUsername: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">رمز عبور فعلی *</label>
                  <input
                    type="password"
                    required
                    dir="ltr"
                    value={secForm.currentPassword}
                    onChange={(e) => setSecForm({ ...secForm, currentPassword: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">رمز عبور جدید (حداقل ۸ کاراکتر) *</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    dir="ltr"
                    value={secForm.newPassword}
                    onChange={(e) => setSecForm({ ...secForm, newPassword: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-left text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-[#ffc808] hover:bg-[#ffd235] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold inline-flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>بروزرسانی نام کاربری و رمز عبور</span>
                </button>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

import Link from 'next/link';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#070709] bg-dark-grid flex items-center justify-center p-6 text-white"
    >
      <div className="max-w-md w-full glass-box rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#ffc808]/15 border border-[#ffc808]/40 text-[#ffc808] mx-auto flex items-center justify-center">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-white">۴۰۴ — صفحه یافت نشد</h1>
        <p className="text-xs sm:text-sm text-zinc-400 leading-7">
          صفحه مورد نظر شما در وب‌سایت تمی اکسپو وجود ندارد یا آدرس آن تغییر کرده است.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#ffc808] text-[#0b0b0e] font-black text-xs sm:text-sm shadow-gold"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی تمی اکسپو</span>
        </Link>
      </div>
    </div>
  );
}

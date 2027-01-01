import Link from 'next/link';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#c5c5c5] bg-dark-grid flex items-center justify-center p-6 text-zinc-950"
    >
      <div className="max-w-md w-full glass-box rounded-2xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#0b0b0e] text-[#ffc808] mx-auto flex items-center justify-center shadow-lg">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-zinc-950">۴۰۴ — صفحه یافت نشد</h1>
        <p className="text-xs sm:text-sm text-zinc-600 leading-7 !text-center [text-align-last:center]">
          صفحه مورد نظر شما در وب‌سایت تمی اکسپو وجود ندارد یا آدرس آن تغییر کرده است.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0b0b0e] hover:bg-zinc-800 text-[#ffc808] font-black text-xs sm:text-sm shadow-lg transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی تمی اکسپو</span>
        </Link>
      </div>
    </div>
  );
}

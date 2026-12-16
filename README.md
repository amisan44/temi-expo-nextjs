# پروژه وب‌سایت رسمی تمی اکسپو (TEMI EXPO) — نسخه Next.js

وب‌سایت لندینگ سئو محور، راست‌چین (RTL) و مدرن با طراحی مشکی و شیشه‌ای (**Dark Liquid Glassmorphism**) برای **تمی اکسپو (شرکت ترسیم گران معماری یکتا)** با فریم‌ورک **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**.

---

## پیش‌نیازها روی سیستم شما
- نصب بودن **Node.js نسخه 18.17 یا بالاتر** (پیشنهادی: Node.js 20 LTS)
- ابزار مدیریت پکیج `npm` (همراه با Node نصب می‌شود)

---

## مراحل راه‌اندازی روی سیستم (Local Setup)

۱. فایل فشرده پروژه را از حالت زیپ خارج (Extract) کنید و ترمینال (یا CMD / PowerShell / ترمینال VS Code) را در پوشه `temi-expo-nextjs` باز کنید:

```bash
cd temi-expo-nextjs
```

۲. پکیج‌ها و وابستگی‌ها را نصب کنید:

```bash
npm install
```

۳. سرور توسعه (Development) را اجرا کنید:

```bash
npm run dev
```

۴. مرورگر خود را باز کرده و آدرس زیر را وارد کنید:

```
http://localhost:3000
```

---

## ساخت خروجی نهایی (Production Build)

برای تست بیلد نهایی و اجرای نسخه پروداکشن روی سرور یا سیستم:

```bash
npm run build
npm run start
```

---

## ساختار پوشه‌ها و اتصال آینده به وردپرس (Headless WordPress)

- `src/app/layout.tsx` — تنظیمات کلی HTML راست‌چین (`lang="fa" dir="rtl"`)، بارگذاری تمام وزن‌های فونت **وزیرمتن (`100` تا `900`)**، متاتگ‌های سئو، OpenGraph و اسکیماهای JSON-LD (`LocalBusiness` و `FAQPage`).
- `src/app/page.tsx` — صفحه اصلی شامل تمامی بخش‌ها به ترتیب استاندارد سئو.
- `src/app/globals.css` — استایل‌های پایه، سیستم باکس‌های شیشه‌ای (`.glass-box`, `.glass-box-gold`) و تنظیمات تایپوگرافی وزیرمتن و تراز دوطرفه (`justify`) پاراگراف‌ها.
- `src/data/mockWordpressData.ts` — داده‌های ساختاریافته نمونه پروژه‌ها، خدمات، رضایت‌نامه‌ها و سؤالات متداول (آماده جایگزینی با `fetch` از REST API یا WPGraphQL وردپرس در کامپوننت‌های سرور Next.js).
- `src/data/iranMap/` — داده‌های کامل SVG نقشه ۳۱ استان ایران، دریای خزر و خلیج فارس برگرفته از `masoudnemati/iran-map`.
- `public/images/` — شامل تصاویر واقعی و رندرهای سه‌بعدی غرفه **اکووات (`ecowat`)** و تصاویر **۸ رضایت‌نامه رسمی مشتریان (`testimonials`)**.

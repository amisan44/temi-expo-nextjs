import { NextResponse } from 'next/server';
import { ensureDatabaseReady, getMysqlPool } from '@/lib/db';

const submitLimiter = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    // جلوگیری از اسپم (حداکثر ۸ فرم در هر ۱۰ دقیقه از یک IP)
    const now = Date.now();
    const record = submitLimiter.get(ip);
    if (record && record.resetAt > now) {
      if (record.count >= 8) {
        return NextResponse.json(
          { error: 'تعداد درخواست‌های ارسالی بیش از حد مجاز است. لطفاً چند دقیقه دیگر تلاش کنید.' },
          { status: 429 },
        );
      }
      record.count += 1;
    } else {
      submitLimiter.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    }

    const body = await request.json();
    const fullName = String(body.name || '').trim().slice(0, 150);
    const companyName = String(body.company || '').trim().slice(0, 180);
    const phone = String(body.phone || '').trim().slice(0, 50);
    const scope = String(body.scope || '').trim().slice(0, 200);
    const exhibition = String(body.exhibition || '').trim().slice(0, 200);
    const area = String(body.area || '').trim().slice(0, 80);

    // فیلد Honeypot مخفی برای مسدودسازی ربات‌های اسپم
    if (body.website_hp) {
      return NextResponse.json({ ok: true });
    }

    if (!fullName || !phone || phone.length < 7) {
      return NextResponse.json(
        { error: 'لطفاً نام و شماره تماس معتبر خود را وارد نمایید.' },
        { status: 400 },
      );
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    await pool.query(
      `INSERT INTO consultation_leads
        (full_name, company_name, phone, exhibition_scope, exhibition_name, booth_area, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fullName, companyName, phone, scope, exhibition, area, ip],
    );

    return NextResponse.json({
      ok: true,
      message: 'درخواست مشاوره و استعلام قیمت شما با موفقیت ثبت شد.',
    });
  } catch (err) {
    console.error('Consultation form DB error:', err);
    return NextResponse.json(
      { error: 'خطا در ثبت اطلاعات در پایگاه داده. لطفاً اتصال MySQL را بررسی کنید یا تلفنی تماس بگیرید.' },
      { status: 500 },
    );
  }
}

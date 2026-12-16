import { NextResponse } from 'next/server';
import { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, getMysqlPool } from '@/lib/db';
import {
  ADMIN_COOKIE_NAME,
  SESSION_COOKIE_MAX_AGE,
  createSignedSessionToken,
  getAdminSecretSlug,
  hashPassword,
  isTrustedAdminOrigin,
  verifyPassword,
} from '@/lib/auth';
import { requireAdminApi } from '@/lib/adminGuard';

const ipLockMap = new Map<string, { fails: number; blockedUntil: number }>();

export async function POST(request: Request) {
  try {
    if (!isTrustedAdminOrigin(request)) {
      return NextResponse.json({ error: 'درخواست نامعتبر.' }, { status: 403 });
    }

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const now = Date.now();
    const ipState = ipLockMap.get(ip);
    if (ipState && ipState.blockedUntil > now) {
      const remainMin = Math.ceil((ipState.blockedUntil - now) / 60000);
      return NextResponse.json(
        { error: `به دلیل تلاش‌های ناموفق متعدد، دسترسی موقتاً تا ${remainMin} دقیقه دیگر مسدود است.` },
        { status: 429 },
      );
    }

    const body = await request.json();

    // بررسی کلید مسیر مخفی پنل برای جلوگیری از فراخوانی مستقیم API بدون دانستن Permalink مخفی
    const providedSlug = String(body.portalSlug || '').trim();
    if (providedSlug !== getAdminSecretSlug()) {
      return NextResponse.json({ error: 'یافت نشد.' }, { status: 404 });
    }

    // فیلد Honeypot ضد ربات
    if (body.trap_field) {
      return NextResponse.json({ error: 'خطای امنیتی.' }, { status: 403 });
    }

    const username = String(body.username || '').trim();
    const password = String(body.password || '');

    if (!username || !password) {
      return NextResponse.json({ error: 'نام کاربری و رمز عبور الزامی است.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM admin_users WHERE username = ? LIMIT 1',
      [username],
    );
    const admin = rows[0];

    // بررسی قفل بودن اکانت در دیتابیس
    if (admin?.locked_until && new Date(admin.locked_until).getTime() > now) {
      return NextResponse.json(
        { error: 'حساب کاربری به دلیل تلاش ناموفق موقتاً قفل شده است. ۱۵ دقیقه دیگر تلاش کنید.' },
        { status: 429 },
      );
    }

    const isValid =
      admin && verifyPassword(password, String(admin.password_hash), String(admin.password_salt));

    if (!isValid) {
      // ثبت تلاش ناموفق روی IP و روی رکورد کاربر در MySQL
      const nextFails = (ipState?.fails || 0) + 1;
      ipLockMap.set(ip, {
        fails: nextFails,
        blockedUntil: nextFails >= 5 ? now + 15 * 60 * 1000 : 0,
      });

      if (admin) {
        const dbFails = Number(admin.failed_attempts || 0) + 1;
        const lockTime = dbFails >= 5 ? new Date(now + 15 * 60 * 1000) : null;
        await pool.query(
          'UPDATE admin_users SET failed_attempts = ?, locked_until = ? WHERE id = ?',
          [dbFails, lockTime, admin.id],
        );
      }

      return NextResponse.json({ error: 'نام کاربری یا رمز عبور اشتباه است.' }, { status: 401 });
    }

    // ورود موفق: صفر کردن شمارنده خطا و ثبت زمان ورود
    ipLockMap.delete(ip);
    await pool.query(
      'UPDATE admin_users SET failed_attempts = 0, locked_until = NULL, last_login_at = NOW() WHERE id = ?',
      [admin.id],
    );

    const token = createSignedSessionToken(Number(admin.id), String(admin.username));
    const response = NextResponse.json({
      ok: true,
      username: admin.username,
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: SESSION_COOKIE_MAX_AGE,
    });

    return response;
  } catch (err: unknown) {
    console.error('Admin login error:', err);
    const code = (err as { code?: string })?.code || '';
    return NextResponse.json(
      {
        error: `خطا در اتصال به دیتابیس MySQL (${code || 'DB_ERROR'}). لطفاً تنظیمات فایل .env.local را بررسی و سرور npm run dev را یک‌بار ری‌استارت کنید.`,
      },
      { status: 500 },
    );
  }
}

/** تغییر رمز عبور یا نام کاربری مدیر از داخل پنل */
export async function PUT(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const currentPassword = String(body.currentPassword || '');
    const newUsername = String(body.newUsername || guard.session.usr).trim();
    const newPassword = String(body.newPassword || '');

    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return NextResponse.json(
        { error: 'رمز عبور فعلی الزامی است و رمز جدید باید حداقل ۸ کاراکتر باشد.' },
        { status: 400 },
      );
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM admin_users WHERE id = ? LIMIT 1',
      [guard.session.uid],
    );
    const admin = rows[0];
    if (!admin || !verifyPassword(currentPassword, admin.password_hash, admin.password_salt)) {
      return NextResponse.json({ error: 'رمز عبور فعلی اشتباه است.' }, { status: 401 });
    }

    const { hash, salt } = hashPassword(newPassword);
    await pool.query(
      'UPDATE admin_users SET username = ?, password_hash = ?, password_salt = ? WHERE id = ?',
      [newUsername, hash, salt, guard.session.uid],
    );

    const freshToken = createSignedSessionToken(guard.session.uid, newUsername);
    const res = NextResponse.json({ ok: true, username: newUsername });
    res.cookies.set(ADMIN_COOKIE_NAME, freshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: SESSION_COOKIE_MAX_AGE,
    });
    return res;
  } catch (err) {
    console.error('Update admin password error:', err);
    return NextResponse.json({ error: 'خطا در بروزرسانی اطلاعات امنیتی مدیر.' }, { status: 500 });
  }
}

/** خروج امن و ابطال کوکی نشست */
export async function DELETE(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return res;
}

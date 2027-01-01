import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ensureDatabaseReady, getMysqlPool, getSiteSettingsSafe } from '@/lib/db';
import { requireAdminApi } from '@/lib/adminGuard';
import { DEFAULT_SITE_SETTINGS } from '@/lib/types';

export const dynamic = 'force-dynamic';

function normalizeStringArray(input: unknown, fallback: string[]): string[] {
  if (Array.isArray(input)) {
    const cleaned = input.map((s) => String(s || '').trim()).filter(Boolean);
    return cleaned.length > 0 ? cleaned : fallback;
  }
  if (typeof input === 'string' && input.trim()) {
    const cleaned = input
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    return cleaned.length > 0 ? cleaned : fallback;
  }
  return fallback;
}

export async function GET(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  const settings = await getSiteSettingsSafe();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();

    await ensureDatabaseReady();
    const pool = getMysqlPool();

    const aboutBackdropUrl =
      String(body.aboutBackdropUrl ?? DEFAULT_SITE_SETTINGS.aboutBackdropUrl).trim() ||
      DEFAULT_SITE_SETTINGS.aboutBackdropUrl;
    const aboutInnerImages = normalizeStringArray(
      body.aboutInnerImages,
      DEFAULT_SITE_SETTINGS.aboutInnerImages,
    );
    const aboutOuterImages = normalizeStringArray(
      body.aboutOuterImages,
      DEFAULT_SITE_SETTINGS.aboutOuterImages,
    );
    const internationalImages = normalizeStringArray(
      body.internationalImages,
      DEFAULT_SITE_SETTINGS.internationalImages,
    );

    await pool.query(
      `UPDATE site_settings SET
        brand_name = ?,
        brand_en = ?,
        brand_tagline = ?,
        legal_name = ?,
        logo_url = ?,
        favicon_url = ?,
        sales_phone_1 = ?,
        sales_phone_2 = ?,
        office_phone_1 = ?,
        office_phone_2 = ?,
        office_address = ?,
        social_telegram = ?,
        social_instagram = ?,
        social_whatsapp = ?,
        social_linkedin = ?,
        social_aparat = ?,
        social_bale = ?,
        about_backdrop_url = ?,
        about_inner_images = ?,
        about_outer_images = ?,
        international_images = ?
      WHERE id = 1`,
      [
        String(body.brandName || 'تمی اکسپو').trim(),
        String(body.brandEn || 'TEMI EXPO').trim(),
        String(body.brandTagline || '').trim(),
        String(body.legalName || 'ترسیم گران معماری یکتا').trim(),
        String(body.logoUrl || '').trim(),
        String(body.faviconUrl || '').trim(),
        String(body.salesPhone1 || '').trim(),
        String(body.salesPhone2 || '').trim(),
        String(body.officePhone1 || '').trim(),
        String(body.officePhone2 || '').trim(),
        String(body.officeAddress || '').trim(),
        String(body.socialTelegram || '').trim(),
        String(body.socialInstagram || '').trim(),
        String(body.socialWhatsapp || '').trim(),
        String(body.socialLinkedin || '').trim(),
        String(body.socialAparat || '').trim(),
        String(body.socialBale || '').trim(),
        aboutBackdropUrl,
        JSON.stringify(aboutInnerImages),
        JSON.stringify(aboutOuterImages),
        JSON.stringify(internationalImages),
      ],
    );

    revalidatePath('/', 'layout');
    const updated = await getSiteSettingsSafe();
    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    console.error('Update site settings error:', err);
    return NextResponse.json({ error: 'خطا در ذخیره تنظیمات در دیتابیس MySQL.' }, { status: 500 });
  }
}

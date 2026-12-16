import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, getMysqlPool } from '@/lib/db';
import { requireAdminApi } from '@/lib/adminGuard';
import { PageSeoDTO } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function fetchAllPageSeo(): Promise<PageSeoDTO[]> {
  await ensureDatabaseReady();
  const pool = getMysqlPool();
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM page_seo ORDER BY id ASC');
  return rows.map((r) => ({
    id: Number(r.id),
    pagePath: r.page_path,
    pageLabel: r.page_label,
    metaTitle: r.meta_title,
    metaDescription: r.meta_description,
    metaKeywords: r.meta_keywords || '',
    canonicalUrl: r.canonical_url || '',
    robots: r.robots || 'index, follow',
    ogTitle: r.og_title || '',
    ogDescription: r.og_description || '',
    ogImage: r.og_image || '',
    schemaJson: r.schema_json || '',
    updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : undefined,
  }));
}

export async function GET(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const pages = await fetchAllPageSeo();
    return NextResponse.json({ pages });
  } catch (err) {
    console.error('Fetch SEO pages error:', err);
    return NextResponse.json({ error: 'خطا در دریافت لیست صفحات سئو.' }, { status: 500 });
  }
}

/** افزودن صفحه جدید یا بروزرسانی متاتگ‌ها و اسکیمای یک صفحه */
export async function POST(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    let pagePath = String(body.pagePath || '/').trim();
    if (!pagePath.startsWith('/')) pagePath = `/${pagePath}`;

    const pageLabel = String(body.pageLabel || pagePath).trim();
    const metaTitle = String(body.metaTitle || '').trim();
    const metaDescription = String(body.metaDescription || '').trim();
    const metaKeywords = String(body.metaKeywords || '').trim();
    const canonicalUrl = String(body.canonicalUrl || '').trim();
    const robots = String(body.robots || 'index, follow').trim();
    const ogTitle = String(body.ogTitle || metaTitle).trim();
    const ogDescription = String(body.ogDescription || metaDescription).trim();
    const ogImage = String(body.ogImage || '').trim();
    const schemaJson = String(body.schemaJson || '').trim();

    if (!metaTitle || !metaDescription) {
      return NextResponse.json(
        { error: 'عنوان متا (Meta Title) و توضیحات متا (Meta Description) الزامی است.' },
        { status: 400 },
      );
    }

    // بررسی معتبر بودن فرمت JSON اسکیما در صورت وارد شدن
    if (schemaJson) {
      try {
        JSON.parse(schemaJson);
      } catch {
        return NextResponse.json(
          { error: 'کد اسکیما (Schema JSON-LD) ساختار JSON معتبری ندارد. لطفاً کاما و آکولادها را بررسی کنید.' },
          { status: 400 },
        );
      }
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();

    await pool.query(
      `INSERT INTO page_seo
        (page_path, page_label, meta_title, meta_description, meta_keywords,
         canonical_url, robots, og_title, og_description, og_image, schema_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         page_label = VALUES(page_label),
         meta_title = VALUES(meta_title),
         meta_description = VALUES(meta_description),
         meta_keywords = VALUES(meta_keywords),
         canonical_url = VALUES(canonical_url),
         robots = VALUES(robots),
         og_title = VALUES(og_title),
         og_description = VALUES(og_description),
         og_image = VALUES(og_image),
         schema_json = VALUES(schema_json)`,
      [
        pagePath,
        pageLabel,
        metaTitle,
        metaDescription,
        metaKeywords,
        canonicalUrl,
        robots,
        ogTitle,
        ogDescription,
        ogImage,
        schemaJson,
      ],
    );

    revalidatePath('/', 'layout');
    revalidatePath(pagePath);
    const pages = await fetchAllPageSeo();
    return NextResponse.json({ ok: true, pages });
  } catch (err) {
    console.error('Save SEO page error:', err);
    return NextResponse.json({ error: 'خطا در ذخیره متاتگ‌ها و اسکیما.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'شناسه نامعتبر.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    // جلوگیری از حذف رکورد صفحه اصلی `/`
    await pool.query("DELETE FROM page_seo WHERE id = ? AND page_path != '/'", [id]);

    const pages = await fetchAllPageSeo();
    return NextResponse.json({ ok: true, pages });
  } catch (err) {
    console.error('Delete SEO page error:', err);
    return NextResponse.json({ error: 'خطا در حذف صفحه سئو.' }, { status: 500 });
  }
}

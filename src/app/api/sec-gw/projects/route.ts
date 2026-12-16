import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, getMysqlPool, mapPortfolioRow } from '@/lib/db';
import { requireAdminApi } from '@/lib/adminGuard';
import { PortfolioProjectDTO } from '@/lib/types';

export const dynamic = 'force-dynamic';

function makeSlug(raw: string, fallbackPrefix = 'project'): string {
  const clean = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return clean || `${fallbackPrefix}-${Date.now()}`;
}

async function fetchAllProjects(): Promise<PortfolioProjectDTO[]> {
  await ensureDatabaseReady();
  const pool = getMysqlPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM portfolio_projects ORDER BY sort_order ASC, id DESC',
  );
  return rows.map(mapPortfolioRow);
}

export async function GET(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const projects = await fetchAllProjects();
    return NextResponse.json({ projects });
  } catch (err) {
    console.error('Fetch projects error:', err);
    return NextResponse.json({ error: 'خطا در دریافت نمونه پروژه‌ها.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const clientBrand = String(body.clientBrand || '').trim();
    const exhibitionName = String(body.exhibitionName || '').trim();
    const title = String(body.title || '').trim() || `غرفه نمایشگاهی ${clientBrand}`;
    const slug = makeSlug(body.slug || `${clientBrand}-${body.city || ''}`);
    const boothType = String(body.boothType || 'غرفه اختصاصی').trim();
    const locationScope = body.locationScope === 'international' ? 'international' : 'iran';
    const city = String(body.city || '').trim();
    const boothArea = String(body.boothArea || '').trim();
    const description = String(body.description || '').trim();
    const featuredImage = String(body.featuredImage || '/images/ecowat/ecowat-6.webp').trim();
    const isActive = body.isActive !== false;

    const servicesProvided = Array.isArray(body.servicesProvided)
      ? body.servicesProvided.map((s: unknown) => String(s).trim()).filter(Boolean)
      : String(body.servicesProvided || '')
          .split(/\r?\n|،|,/)
          .map((s) => s.trim())
          .filter(Boolean);

    const galleryImages = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];

    if (!clientBrand || !exhibitionName || !city || !boothArea || !description) {
      return NextResponse.json(
        { error: 'فیلدهای برند کارفرما، نام نمایشگاه، شهر، متراژ غرفه و توضیحات الزامی هستند.' },
        { status: 400 },
      );
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();

    const [maxRows] = await pool.query<RowDataPacket[]>(
      'SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM portfolio_projects',
    );
    const nextSortOrder = Number(maxRows[0]?.maxOrder || 0) + 1;

    await pool.query(
      `INSERT INTO portfolio_projects
        (slug, title, client_brand, exhibition_name, booth_type, location_scope,
         city, booth_area, services_provided, description, featured_image,
         gallery_images, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        title,
        clientBrand,
        exhibitionName,
        boothType,
        locationScope,
        city,
        boothArea,
        JSON.stringify(servicesProvided),
        description,
        featuredImage,
        JSON.stringify(galleryImages),
        nextSortOrder,
        isActive ? 1 : 0,
      ],
    );

    revalidatePath('/', 'layout');
    revalidatePath('/projects');
    revalidatePath(`/projects/${slug}`);

    const projects = await fetchAllProjects();
    return NextResponse.json({ ok: true, projects });
  } catch (err: unknown) {
    console.error('Create project error:', err);
    const code = (err as { code?: string })?.code;
    if (code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: 'نامک (Slug) این پروژه تکراری است. لطفاً یک اسلاگ متفاوت وارد کنید.' },
        { status: 400 },
      );
    }
    return NextResponse.json({ error: 'خطا در ثبت نمونه پروژه جدید.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: 'شناسه پروژه نامعتبر است.' }, { status: 400 });
    }

    const clientBrand = String(body.clientBrand || '').trim();
    const exhibitionName = String(body.exhibitionName || '').trim();
    const title = String(body.title || '').trim() || `غرفه نمایشگاهی ${clientBrand}`;
    const slug = makeSlug(body.slug || `${clientBrand}-${id}`);
    const boothType = String(body.boothType || 'غرفه اختصاصی').trim();
    const locationScope = body.locationScope === 'international' ? 'international' : 'iran';
    const city = String(body.city || '').trim();
    const boothArea = String(body.boothArea || '').trim();
    const description = String(body.description || '').trim();
    const featuredImage = String(body.featuredImage || '/images/ecowat/ecowat-6.webp').trim();
    const sortOrder = Number(body.sortOrder ?? 1);
    const isActive = body.isActive !== false;

    const servicesProvided = Array.isArray(body.servicesProvided)
      ? body.servicesProvided.map((s: unknown) => String(s).trim()).filter(Boolean)
      : String(body.servicesProvided || '')
          .split(/\r?\n|،|,/)
          .map((s) => s.trim())
          .filter(Boolean);

    const galleryImages = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];

    await ensureDatabaseReady();
    const pool = getMysqlPool();

    await pool.query(
      `UPDATE portfolio_projects SET
        slug = ?,
        title = ?,
        client_brand = ?,
        exhibition_name = ?,
        booth_type = ?,
        location_scope = ?,
        city = ?,
        booth_area = ?,
        services_provided = ?,
        description = ?,
        featured_image = ?,
        gallery_images = ?,
        sort_order = ?,
        is_active = ?
       WHERE id = ?`,
      [
        slug,
        title,
        clientBrand,
        exhibitionName,
        boothType,
        locationScope,
        city,
        boothArea,
        JSON.stringify(servicesProvided),
        description,
        featuredImage,
        JSON.stringify(galleryImages),
        sortOrder,
        isActive ? 1 : 0,
        id,
      ],
    );

    revalidatePath('/', 'layout');
    revalidatePath('/projects');
    revalidatePath(`/projects/${slug}`);

    const projects = await fetchAllProjects();
    return NextResponse.json({ ok: true, projects });
  } catch (err) {
    console.error('Update project error:', err);
    return NextResponse.json({ error: 'خطا در بروزرسانی نمونه پروژه.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'شناسه پروژه نامعتبر است.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    await pool.query('DELETE FROM portfolio_projects WHERE id = ?', [id]);

    revalidatePath('/', 'layout');
    revalidatePath('/projects');

    const projects = await fetchAllProjects();
    return NextResponse.json({ ok: true, projects });
  } catch (err) {
    console.error('Delete project error:', err);
    return NextResponse.json({ error: 'خطا در حذف نمونه پروژه.' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import { ensureDatabaseReady, getMysqlPool } from '@/lib/db';
import { requireAdminApi } from '@/lib/adminGuard';
import { NavMenuItemDTO } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function fetchAllMenus(): Promise<NavMenuItemDTO[]> {
  await ensureDatabaseReady();
  const pool = getMysqlPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT * FROM nav_menus ORDER BY sort_order ASC, id ASC',
  );
  return rows.map((r) => ({
    id: Number(r.id),
    label: r.label,
    href: r.href,
    sortOrder: Number(r.sort_order),
    isActive: Boolean(r.is_active),
    openInNewTab: Boolean(r.open_in_new_tab),
  }));
}

export async function GET(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const menus = await fetchAllMenus();
    return NextResponse.json({ menus });
  } catch (err) {
    console.error('Fetch menus error:', err);
    return NextResponse.json({ error: 'خطا در خواندن منوها از MySQL.' }, { status: 500 });
  }
}

/** ساخت آیتم منوی جدید */
export async function POST(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const label = String(body.label || '').trim();
    const href = String(body.href || '').trim();
    const openInNewTab = Boolean(body.openInNewTab);
    const isActive = body.isActive !== false;

    if (!label || !href) {
      return NextResponse.json({ error: 'عنوان منو و لینک مقصد الزامی است.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [maxRows] = await pool.query<RowDataPacket[]>(
      'SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM nav_menus',
    );
    const nextOrder = Number(maxRows[0]?.maxOrder || 0) + 1;

    await pool.query<ResultSetHeader>(
      'INSERT INTO nav_menus (label, href, sort_order, is_active, open_in_new_tab) VALUES (?, ?, ?, ?, ?)',
      [label, href, nextOrder, isActive ? 1 : 0, openInNewTab ? 1 : 0],
    );

    revalidatePath('/', 'layout');
    const menus = await fetchAllMenus();
    return NextResponse.json({ ok: true, menus });
  } catch (err) {
    console.error('Create menu error:', err);
    return NextResponse.json({ error: 'خطا در ایجاد منوی جدید.' }, { status: 500 });
  }
}

/** بروزرسانی دسته‌ای ترتیب و مشخصات منوها (جابه‌جایی بالا/پایین یا ویرایش) */
export async function PUT(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const items: NavMenuItemDTO[] = Array.isArray(body.menus) ? body.menus : [];

    await ensureDatabaseReady();
    const pool = getMysqlPool();

    for (let i = 0; i < items.length; i++) {
      const m = items[i];
      await pool.query(
        `UPDATE nav_menus
         SET label = ?, href = ?, sort_order = ?, is_active = ?, open_in_new_tab = ?
         WHERE id = ?`,
        [
          String(m.label || '').trim(),
          String(m.href || '#').trim(),
          i + 1,
          m.isActive ? 1 : 0,
          m.openInNewTab ? 1 : 0,
          Number(m.id),
        ],
      );
    }

    revalidatePath('/', 'layout');
    const menus = await fetchAllMenus();
    return NextResponse.json({ ok: true, menus });
  } catch (err) {
    console.error('Reorder/update menus error:', err);
    return NextResponse.json({ error: 'خطا در ذخیره تغییرات منوها.' }, { status: 500 });
  }
}

/** حذف یک منو */
export async function DELETE(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'شناسه منو نامعتبر است.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    await pool.query('DELETE FROM nav_menus WHERE id = ?', [id]);

    revalidatePath('/', 'layout');
    const menus = await fetchAllMenus();
    return NextResponse.json({ ok: true, menus });
  } catch (err) {
    console.error('Delete menu error:', err);
    return NextResponse.json({ error: 'خطا در حذف آیتم منو.' }, { status: 500 });
  }
}

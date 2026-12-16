import { NextResponse } from 'next/server';
import { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, getMysqlPool, mapLeadRow } from '@/lib/db';
import { requireAdminApi } from '@/lib/adminGuard';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM consultation_leads ORDER BY created_at DESC, id DESC',
    );
    return NextResponse.json({ leads: rows.map(mapLeadRow) });
  } catch (err) {
    console.error('Fetch leads error:', err);
    return NextResponse.json({ error: 'خطا در دریافت لیست درخواست‌های مشاوره.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = String(body.status || 'new');
    const adminNote = String(body.adminNote ?? '').trim();

    if (!id || !['new', 'contacted', 'quoted', 'archived'].includes(status)) {
      return NextResponse.json({ error: 'اطلاعات نامعتبر.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    await pool.query(
      'UPDATE consultation_leads SET status = ?, admin_note = ? WHERE id = ?',
      [status, adminNote, id],
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM consultation_leads ORDER BY created_at DESC, id DESC',
    );
    return NextResponse.json({ ok: true, leads: rows.map(mapLeadRow) });
  } catch (err) {
    console.error('Update lead error:', err);
    return NextResponse.json({ error: 'خطا در بروزرسانی وضعیت درخواست.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const guard = requireAdminApi(request);
  if ('errorResponse' in guard) return guard.errorResponse;

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'شناسه درخواست نامعتبر.' }, { status: 400 });
    }

    await ensureDatabaseReady();
    const pool = getMysqlPool();
    await pool.query('DELETE FROM consultation_leads WHERE id = ?', [id]);

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM consultation_leads ORDER BY created_at DESC, id DESC',
    );
    return NextResponse.json({ ok: true, leads: rows.map(mapLeadRow) });
  } catch (err) {
    console.error('Delete lead error:', err);
    return NextResponse.json({ error: 'خطا در حذف درخواست.' }, { status: 500 });
  }
}

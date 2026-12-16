import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  AdminSessionPayload,
  isTrustedAdminOrigin,
  verifySignedSessionToken,
} from './auth';

export function getAdminSession(): AdminSessionPayload | null {
  const cookieStore = cookies();
  const raw = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySignedSessionToken(raw);
}

export function requireAdminApi(
  request: Request,
): { session: AdminSessionPayload } | { errorResponse: NextResponse } {
  if (!isTrustedAdminOrigin(request)) {
    return {
      errorResponse: NextResponse.json({ error: 'درخواست نامعتبر (CSRF).' }, { status: 403 }),
    };
  }
  const session = getAdminSession();
  if (!session) {
    return {
      errorResponse: NextResponse.json({ error: 'عدم دسترسی؛ لطفاً مجدداً وارد شوید.' }, { status: 401 }),
    };
  }
  return { session };
}

import crypto from 'crypto';

export const ADMIN_COOKIE_NAME = 'temi_sec_sess';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // ۱۲ ساعت اعتبار توکن

export function getAdminSecretSlug(): string {
  return process.env.ADMIN_SECRET_SLUG || 'portal-tx9k4m7v2q8n';
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    '9f4c8a2e7b1d6035c4e8f2a9b7d1e5c3a8f4b2d6e9c1a7f3b5d8e2c4a6f0b9d3'
  );
}

/** هش کردن رمز عبور با الگوریتم امن scrypt و Salt تصادفی */
export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(24).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return {
    hash: derivedKey.toString('hex'),
    salt,
  };
}

/** مقایسه امن (Constant-Time) رمز عبور در برابر حملات Timing */
export function verifyPassword(password: string, storedHash: string, storedSalt: string): boolean {
  try {
    const { hash } = hashPassword(password, storedSalt);
    const a = Buffer.from(hash, 'hex');
    const b = Buffer.from(storedHash, 'hex');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export interface AdminSessionPayload {
  uid: number;
  usr: string;
  exp: number;
  nonce: string;
}

/** تولید توکن امضاشده با HMAC-SHA256 */
export function createSignedSessionToken(userId: number, username: string): string {
  const payload: AdminSessionPayload = {
    uid: userId,
    usr: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    nonce: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

/** اعتبارسنجی ضد دستکاری توکن نشست ادمین */
export function verifySignedSessionToken(token?: string | null): AdminSessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AdminSessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/** بررسی CSRF و مطابقت Origin درخواست‌های مدیریتی */
export function isTrustedAdminOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export const SESSION_COOKIE_MAX_AGE = SESSION_TTL_SECONDS;

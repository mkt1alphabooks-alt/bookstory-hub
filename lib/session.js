import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { findAccount } from './accounts';
import { findAuthorAccount, asUser } from './authorAccounts';

export const SESSION_COOKIE = 'bs_sess';
const DAYS = 30;

function sign(v) {
  const s = process.env.SESSION_SECRET;
  if (!s) return null;
  return createHmac('sha256', s).update(v).digest('base64url');
}

export async function startSession(acc) {
  const exp = Date.now() + DAYS * 864e5;
  const v = `${acc.u}.${exp}`;
  const sig = sign(v);
  if (!sig) throw new Error('SESSION_SECRET chưa đặt');
  (await cookies()).set(SESSION_COOKIE, `${v}.${sig}`, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: DAYS * 86400 });
}

export async function endSession() {
  (await cookies()).set(SESSION_COOKIE, '', { path: '/', maxAge: 0 });
}

// Trả về tài khoản đang đăng nhập (vai trò lấy từ danh sách tài khoản, không tin cookie).
export async function currentUser() {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const i = raw.lastIndexOf('.');
  const v = raw.slice(0, i), sig = raw.slice(i + 1);
  const exp = sign(v);
  if (!exp || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(exp);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const k = v.lastIndexOf('.');
  const u = v.slice(0, k), t = v.slice(k + 1);
  if (!(Number(t) > Date.now())) return null;
  if (u.includes('@')) {
    const a = await findAuthorAccount(u);
    return a && a.active ? asUser(a) : null;
  }
  return findAccount(u);
}

export async function hasRole(...roles) {
  const u = await currentUser();
  return !!u && roles.includes(u.role);
}

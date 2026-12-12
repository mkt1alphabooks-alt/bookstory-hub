import { cookies } from 'next/headers';
import { timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'bs_admin';
export function adminKeyMatches(key) {
  const exp = process.env.ADMIN_KEY;
  if (!exp || !key) return false;
  const a = Buffer.from(String(key)), b = Buffer.from(exp);
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function isAdmin() {
  const jar = await cookies();
  return adminKeyMatches(jar.get(ADMIN_COOKIE)?.value);
}

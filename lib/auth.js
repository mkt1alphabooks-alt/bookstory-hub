import { cookies } from 'next/headers';
import { timingSafeEqual } from 'node:crypto';

export function cookieName(slug) { return `bs_report_${slug.replace(/-/g, '_')}`; }

export function keyMatches(author, key) {
  const expected = process.env[author.reportKeyEnv];
  if (!expected || !key) return false;
  const a = Buffer.from(String(key));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAuthorized(author) {
  const jar = await cookies();
  return keyMatches(author, jar.get(cookieName(author.slug))?.value);
}

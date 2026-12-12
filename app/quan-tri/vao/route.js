import { NextResponse } from 'next/server';
import { adminKeyMatches, ADMIN_COOKIE } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const url = new URL(req.url);
  const key = url.searchParams.get('key') || '';
  if (!adminKeyMatches(key)) return NextResponse.redirect(new URL('/quan-tri?sai=1', url));
  const res = NextResponse.redirect(new URL('/quan-tri', url));
  res.cookies.set(ADMIN_COOKIE, key, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
  res.headers.set('Referrer-Policy', 'no-referrer');
  return res;
}

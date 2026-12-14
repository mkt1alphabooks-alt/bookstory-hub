import { NextResponse } from 'next/server';
import { qaKeyMatches, QA_COOKIE } from '@/lib/qa';
import { adminKeyMatches, ADMIN_COOKIE } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const url = new URL(req.url);
  const key = url.searchParams.get('key') || '';
  const res = NextResponse.redirect(new URL('/kiem-thu', url));
  res.headers.set('Referrer-Policy', 'no-referrer');
  const opt = { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 60 };
  if (qaKeyMatches(key)) res.cookies.set(QA_COOKIE, key, opt);
  else if (adminKeyMatches(key)) res.cookies.set(ADMIN_COOKIE, key, opt);
  else return NextResponse.redirect(new URL('/kiem-thu?sai=1', url));
  return res;
}

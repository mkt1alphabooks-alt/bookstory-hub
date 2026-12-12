// Đường link riêng gửi cho tác giả: /<slug>/bao-cao/vao?key=<mã>
import { NextResponse } from 'next/server';
import { getAuthor } from '@/data/authors';
import { keyMatches, cookieName } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  const url = new URL(req.url);
  const key = url.searchParams.get('key') || '';
  if (!a) return new Response('Không tìm thấy', { status: 404 });
  if (!keyMatches(a, key)) return NextResponse.redirect(new URL(`/${slug}/bao-cao?sai=1`, url));
  const res = NextResponse.redirect(new URL(`/${slug}/bao-cao`, url));
  res.cookies.set(cookieName(slug), key, { httpOnly: true, secure: true, sameSite: 'lax', path: `/${slug}`, maxAge: 60 * 60 * 24 * 30 });
  res.headers.set('Referrer-Policy', 'no-referrer');
  return res;
}

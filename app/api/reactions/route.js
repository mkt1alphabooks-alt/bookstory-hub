import { NextResponse } from 'next/server';
import { isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';
import { REACTIONS, reactionCounts } from '@/lib/reactions';

export async function GET(req) {
  const slug = new URL(req.url).searchParams.get('slug') || '';
  if (!(await isAuthorSlug(slug))) return NextResponse.json({}, { status: 404 });
  return NextResponse.json(await reactionCounts(slug), { headers: { 'cache-control': 'no-store' } });
}

// Độc giả không cần đăng nhập: mỗi trình duyệt có một mã ngẫu nhiên (rid) lưu trong máy.
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || ''), postId = String(b.postId || '').slice(0, 20), rid = String(b.rid || '');
  if (!(await isAuthorSlug(slug)) || !REACTIONS.includes(b.emoji) || !/^[a-z0-9]{12,40}$/.test(rid) || !/^[a-f0-9]{8}$/.test(postId)) return NextResponse.json({ error: 'Không hợp lệ.' }, { status: 400 });
  try { await saveRecord(`react/${slug}`, { id: newId(), createdAt: new Date().toISOString(), postId, emoji: b.emoji, rid, on: !!b.on }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

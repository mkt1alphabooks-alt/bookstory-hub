import { NextResponse } from 'next/server';
import { canEdit, isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';
import { POST_KINDS } from '@/lib/authorContent';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

async function guard(slug) {
  if (!isAuthorSlug(slug)) return [null, NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 })];
  const u = await canEdit(slug);
  if (!u) return [null, NextResponse.json({ error: 'Bạn cần đăng nhập đúng tài khoản tác giả.' }, { status: 401 })];
  return [u, null];
}

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || '');
  const [u, err] = await guard(slug); if (err) return err;
  const title = clip(b.title, 140), body = clip(b.body, 6000);
  const kind = POST_KINDS[b.kind] ? b.kind : 'bai-viet';
  const video = /^https:\/\/\S+$/.test(clip(b.video, 300)) ? clip(b.video, 300) : '';
  if (title.length < 4 || (body.length < 20 && !video)) return NextResponse.json({ error: 'Nhập tiêu đề và nội dung (ít nhất 20 ký tự) hoặc link video.' }, { status: 400 });
  try { await saveRecord(`post/${slug}`, { id: newId(), createdAt: new Date().toISOString(), slug, kind, title, body, video, by: u.u }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

export async function PATCH(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || '');
  const [u, err] = await guard(slug); if (err) return err;
  try { await saveRecord(`postmod/${slug}`, { id: newId(), createdAt: new Date().toISOString(), postId: String(b.id), set: { hidden: !!b.hidden }, by: u.u }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

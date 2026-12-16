import { NextResponse } from 'next/server';
import { isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';

export async function POST(req) {
  const b = await req.json().catch(() => null);
  const slug = String(b?.slug || '');
  if (!(await isAuthorSlug(slug))) return NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 });
  const name = String(b.name || '').trim().slice(0, 120), contact = String(b.contact || '').trim().slice(0, 160);
  if (!name || contact.length < 6) return NextResponse.json({ error: 'Vui lòng nhập họ tên và điện thoại/email.' }, { status: 400 });
  try { await saveRecord(`follow/${slug}`, { id: newId(), createdAt: new Date().toISOString(), name, contact }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

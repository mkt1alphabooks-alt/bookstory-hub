import { NextResponse } from 'next/server';
import { isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';
import { canEdit } from '@/lib/profile';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

// Độc giả gửi thư / câu hỏi, hoặc tác giả duyệt / trả lời (action).
export async function POST(req) {
  const b = await req.json().catch(() => null);
  const slug = String(b?.slug || '');
  if (!(await isAuthorSlug(slug))) return NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 });
  const now = new Date().toISOString();
  if (b.action) {
    const u = await canEdit(slug);
    if (!u) return NextResponse.json({ error: 'Bạn cần đăng nhập để duyệt thư.' }, { status: 401 });
    const set = {};
    if (b.action === 'approve') set.approved = true;
    if (b.action === 'unapprove') set.approved = false;
    if (b.action === 'hide') set.hidden = true;
    if (b.action === 'unhide') set.hidden = false;
    if (b.action === 'reply') set.reply = clip(b.reply, 2000);
    if (!Object.keys(set).length || !b.mailId) return NextResponse.json({ error: 'Thao tác không hợp lệ.' }, { status: 400 });
    try { await saveRecord(`mailmod/${slug}`, { id: newId(), createdAt: now, by: u.u, mailId: String(b.mailId).slice(0, 20), set }); }
    catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được.' }, { status: 500 }); }
    return NextResponse.json({ ok: true });
  }
  const name = clip(b.name, 120), contact = clip(b.contact, 160), body = clip(b.body, 2000);
  const kind = b.kind === 'hoi-dap' ? 'hoi-dap' : 'thu';
  const mode = b.mode === 'cong-khai' ? 'cong-khai' : 'rieng-tu';
  if (!name || contact.length < 6 || body.length < 5) return NextResponse.json({ error: 'Vui lòng nhập họ tên, điện thoại/email và nội dung.' }, { status: 400 });
  try { await saveRecord(`mail/${slug}`, { id: newId(), createdAt: now, name, contact, body, kind, mode, book: clip(b.book, 160) }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

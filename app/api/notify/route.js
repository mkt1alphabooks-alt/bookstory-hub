import { NextResponse } from 'next/server';
import { getUpcoming } from '@/data/podcasts';
import { getAuthor } from '@/data/authors';
import { saveRecord, newId } from '@/lib/store';

export async function POST(req) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  const book = String(b.book || '');
  const talkAuthor = book.startsWith('talk-') ? getAuthor(book.slice(5)) : null;
  const up = talkAuthor ? { notify: `talk-${talkAuthor.slug}` } : getUpcoming(book);
  const name = String(b.name || '').trim().slice(0, 120);
  const contact = String(b.contact || '').trim().slice(0, 160);
  if (!up || !name || contact.length < 6) return NextResponse.json({ error: 'Vui lòng nhập họ tên và điện thoại/email.' }, { status: 400 });
  try {
    await saveRecord(`notify/${up.notify}`, { id: newId(), createdAt: new Date().toISOString(), book: up.notify, name, contact });
  } catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

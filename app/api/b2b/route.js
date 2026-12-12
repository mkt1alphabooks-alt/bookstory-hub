import { NextResponse } from 'next/server';
import { getAuthor } from '@/data/authors';
import { saveRecord, newId } from '@/lib/store';

const c = (v, n) => String(v ?? '').trim().slice(0, n);
const TYPES = { 'qua-tang': 'Quà tặng doanh nghiệp', 'talk': 'Talk riêng cho doanh nghiệp', 'tai-tro': 'Tài trợ / Đồng hành xuất bản' };

export async function POST(req) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  const a = b.book && b.book !== 'chung' ? getAuthor(b.book) : null;
  if (b.book && b.book !== 'chung' && !a) return NextResponse.json({ error: 'Không tìm thấy sách.' }, { status: 404 });
  const types = (Array.isArray(b.types) ? b.types : [b.types]).filter((t) => TYPES[t]);
  const rec = {
    id: newId(), createdAt: new Date().toISOString(), book: a ? a.slug : 'chung',
    types, company: c(b.company, 160), contactName: c(b.contactName, 120), role: c(b.role, 80),
    phone: c(b.phone, 20), email: c(b.email, 160), quantity: parseInt(b.quantity, 10) || null,
    sponsorTier: c(b.sponsorTier, 40), timing: c(b.timing, 120), note: c(b.note, 1500),
  };
  if (!types.length || !rec.company || !rec.contactName || !rec.phone) return NextResponse.json({ error: 'Vui lòng chọn nhu cầu và nhập doanh nghiệp, người liên hệ, điện thoại.' }, { status: 400 });
  try { await saveRecord(`b2b/${rec.book}`, rec); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true, code: `DN-${rec.id.toUpperCase()}` });
}

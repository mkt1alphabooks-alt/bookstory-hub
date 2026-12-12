import { NextResponse } from 'next/server';
import { saveRecord, newId } from '@/lib/store';

const c = (v, n) => String(v ?? '').trim().slice(0, n);
const GENRES = ['Hồi ký / tự truyện', 'Học thuật / lịch sử', 'Y khoa', 'Gia phả', 'Lịch sử doanh nghiệp, doanh nhân', 'Khác'];
const IMPRINT = { 'Hồi ký / tự truyện': 'Sống', 'Học thuật / lịch sử': 'Omega+', 'Y khoa': 'MedInsights', 'Gia phả': 'Di sản', 'Lịch sử doanh nghiệp, doanh nhân': 'Alpha Books', 'Khác': 'Chờ phân loại' };

export async function POST(req) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  const rec = {
    id: newId(),
    createdAt: new Date().toISOString(),
    name: c(b.name, 120), kind: c(b.kind, 40), email: c(b.email, 160), phone: c(b.phone, 20),
    genre: GENRES.includes(b.genre) ? b.genre : 'Khác',
    stage: c(b.stage, 60), title: c(b.title, 200), summary: c(b.summary, 2000),
    network: c(b.network, 100), link: c(b.link, 500), plan: c(b.plan, 40),
  };
  rec.imprint = IMPRINT[rec.genre];
  if (!rec.name || !rec.phone || !rec.summary) return NextResponse.json({ error: 'Vui lòng nhập họ tên, điện thoại và giới thiệu ngắn.' }, { status: 400 });
  try { await saveRecord('manuscripts', rec); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true, code: `BT-${rec.id.toUpperCase()}`, imprint: rec.imprint });
}

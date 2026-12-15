import { NextResponse } from 'next/server';
import { getProject, getReward } from '@/data/crowdfund';
import { saveRecord, newId } from '@/lib/store';

export async function POST(req) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  const p = getProject(String(b.project || ''));
  const r = getReward(String(b.reward || ''));
  const name = String(b.name || '').trim().slice(0, 120);
  const contact = String(b.contact || '').trim().slice(0, 160);
  if (!p || !r) return NextResponse.json({ error: 'Vui lòng chọn một mức ủng hộ.' }, { status: 400 });
  if (!name || contact.length < 6) return NextResponse.json({ error: 'Vui lòng nhập họ tên và điện thoại/email.' }, { status: 400 });
  let amount = r.price;
  if (r.free) {
    amount = Math.round(Number(b.amount) || 0);
    if (amount < r.price || amount > 500000000) return NextResponse.json({ error: `Số tiền ủng hộ tự do từ ${r.price.toLocaleString('vi-VN')} đ.` }, { status: 400 });
  }
  const rec = {
    id: newId(), createdAt: new Date().toISOString(), project: p.slug, reward: r.id, amount, name, contact,
    publicName: b.publicName === false ? false : true, note: String(b.note || '').trim().slice(0, 500), status: 'cho-xac-nhan',
  };
  try { await saveRecord(`pledge/${p.slug}`, rec); } catch (e) { console.error(e); return NextResponse.json({ error: 'Hệ thống chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

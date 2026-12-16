import { NextResponse } from 'next/server';
import { saveRecord, newId } from '@/lib/store';
import { getCampaigns, isOpen } from '@/lib/authorContent';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || ''), id = String(b.campaign || '');
  const c = (await getCampaigns(slug, { withOrders: false })).find((x) => x.id === id);
  if (!c || !isOpen(c)) return NextResponse.json({ error: 'Đợt đặt trước này đã đóng.' }, { status: 404 });
  const name = clip(b.name, 120), phone = clip(b.phone, 20), email = clip(b.email, 160);
  const qty = Math.round(Number(b.qty));
  if (!name || !/^[0-9+ .]{8,20}$/.test(phone)) return NextResponse.json({ error: 'Nhập họ tên và số điện thoại.' }, { status: 400 });
  if (!(qty >= 1 && qty <= 500)) return NextResponse.json({ error: 'Số lượng từ 1 đến 500 cuốn.' }, { status: 400 });
  if (!b.consent) return NextResponse.json({ error: 'Vui lòng đồng ý để Alpha Books liên hệ xác nhận đơn.' }, { status: 400 });
  const rec = { id: newId(), createdAt: new Date().toISOString(), slug, campaign: id, name, phone, email, qty, address: clip(b.address, 300), note: clip(b.note, 500), amount: qty * c.price };
  try { await saveRecord(`corder/${id}`, rec); } catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { getAuthor } from '@/data/authors';
import { saveOrder } from '@/lib/orders';
import { getHtxb } from '@/data/htxb';
import { saveRecord } from '@/lib/store';

const BOOK_PICKUP = ['giao-tan-nha', 'tram-hn', 'tram-hcm'];

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 }); }
  if (b.book) return bookOrder(b);
  const a = getAuthor(b.author);
  if (!a) return NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 });
  const tier = a.tiers.find((t) => t.id === b.tier);
  const pickup = a.pickup.find((p) => p.id === b.pickup);
  const quantity = parseInt(b.quantity, 10);
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 20);
  const address = clean(b.address, 300);
  if (!tier || !pickup) return NextResponse.json({ error: 'Vui lòng chọn gói và nơi nhận.' }, { status: 400 });
  if (!name || !/^[0-9 +.]{9,15}$/.test(phone)) return NextResponse.json({ error: 'Vui lòng nhập họ tên và số điện thoại hợp lệ.' }, { status: 400 });
  if (!(quantity >= 1 && quantity <= 5000)) return NextResponse.json({ error: "Số lượng từ 1 đến 5.000." }, { status: 400 });
  if (pickup.id === 'giao-tan-nha' && !address) return NextResponse.json({ error: 'Vui lòng nhập địa chỉ nhận sách.' }, { status: 400 });

  const id = randomBytes(4).toString('hex');
  const order = {
    id,
    code: `BS-${id.toUpperCase()}`,
    author: a.slug,
    createdAt: new Date().toISOString(),
    name, phone,
    email: clean(b.email, 160),
    tier: tier.id,
    quantity,
    pickup: pickup.id,
    address,
    note: clean(b.note, 500),
  };
  try {
    await saveOrder(order);
  } catch (e) {
    console.error('saveOrder failed', e);
    return NextResponse.json({ error: 'Hệ thống chưa lưu được đơn, vui lòng thử lại sau.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, code: order.code });
}

// Đơn đặt sách HTXB (danh mục Đặt sách)
async function bookOrder(b) {
  const book = getHtxb(String(b.book));
  if (!book) return NextResponse.json({ error: 'Không tìm thấy sách.' }, { status: 404 });
  const quantity = parseInt(b.quantity, 10);
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 20);
  const address = clean(b.address, 300);
  const pickup = BOOK_PICKUP.includes(b.pickup) ? b.pickup : null;
  if (!pickup) return NextResponse.json({ error: 'Vui lòng chọn nơi nhận sách.' }, { status: 400 });
  if (!name || !/^[0-9 +.]{9,15}$/.test(phone)) return NextResponse.json({ error: 'Vui lòng nhập họ tên và số điện thoại hợp lệ.' }, { status: 400 });
  if (!(quantity >= 1 && quantity <= 5000)) return NextResponse.json({ error: "Số lượng từ 1 đến 5.000." }, { status: 400 });
  if (pickup === 'giao-tan-nha' && !address) return NextResponse.json({ error: 'Vui lòng nhập địa chỉ nhận sách.' }, { status: 400 });
  const id = randomBytes(4).toString('hex');
  const rec = {
    id, code: `DS-${id.toUpperCase()}`, book: book.slug, title: book.title, price: book.price,
    createdAt: new Date().toISOString(), name, phone, email: clean(b.email, 160),
    quantity, pickup, address, note: clean(b.note, 500),
  };
  try { await saveRecord('htxb-orders', rec); } catch (e) {
    console.error('save htxb order failed', e);
    return NextResponse.json({ error: 'Hệ thống chưa lưu được đơn, vui lòng thử lại sau.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, code: rec.code });
}

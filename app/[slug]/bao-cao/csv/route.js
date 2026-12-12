import { getAuthor } from '@/data/authors';
import { getOrders } from '@/lib/orders';
import { isAuthorized } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export async function GET(req, { params }) {
  const { slug } = await params;
  const a = getAuthor(slug);
  if (!a || !(await isAuthorized(a))) return new Response('Không có quyền truy cập', { status: 401 });
  const orders = await getOrders(slug);
  const tierName = Object.fromEntries(a.tiers.map((x) => [x.id, x.name]));
  const pickName = Object.fromEntries(a.pickup.map((x) => [x.id, x.name]));
  const head = ['Mã đơn', 'Thời gian (UTC)', 'Họ tên', 'Điện thoại', 'Email', 'Gói', 'Số lượng', 'Nơi nhận', 'Địa chỉ', 'Ghi chú'];
  const rows = orders.map((o) => [o.code, o.createdAt, o.name, o.phone, o.email, tierName[o.tier], o.quantity, pickName[o.pickup], o.address, o.note]);
  const csv = '﻿' + [head, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
  return new Response(csv, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="BOOKSTORY_${slug.toUpperCase().replace(/-/g, '')}_DONDATTRUOC.csv"`,
      'cache-control': 'no-store',
    },
  });
}

import { canQA, listReports, listResults } from '@/lib/qa';
import { testcases, groups } from '@/data/testcases';

export const dynamic = 'force-dynamic';
const fmt = (iso) => (iso ? new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }) : '');
const cell = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';

export async function GET(req) {
  if (!(await canQA())) return new Response('Không có quyền', { status: 403 });
  const loai = new URL(req.url).searchParams.get('loai');
  const origin = new URL(req.url).origin;
  let rows, name;
  if (loai === 'ca') {
    const res = await listResults();
    name = 'ket-qua-kiem-thu';
    rows = [['Mã ca', 'Nhóm', 'Ca kiểm thử', 'Vai trò', 'Người thử', 'Ngày thử', 'Thiết bị & trình duyệt', 'Kết quả', 'Mã lỗi / đề xuất', 'Ghi chú']];
    for (const t of testcases) {
      const rs = res.filter((r) => r.tc === t.id);
      if (!rs.length) rows.push([t.id, groups[t.g], t.title, t.role, '', '', '', 'Chưa thử', '', '']);
      for (const r of rs) rows.push([t.id, groups[t.g], t.title, t.role, r.tester, r.date, r.device, r.result, r.bug, r.note]);
    }
  } else {
    const reps = await listReports();
    name = 'loi-va-de-xuat';
    rows = [['Mã', 'Ngày báo', 'Người báo', 'Vai trò khi thử', 'Loại', 'Mã ca kiểm thử', 'Trang / đường link', 'Thiết bị & trình duyệt', 'Mô tả ngắn', 'Các bước làm', 'Kết quả mong đợi', 'Kết quả thực tế / Lý do đề xuất', 'Mức độ', 'Ảnh (link)', 'Trạng thái', 'Phản hồi của kỹ thuật', 'Phản hồi của Alpha Books']];
    for (const r of [...reps].reverse()) {
      const actual = r.kind === 'Lỗi' ? r.actual : [r.current && 'Hiện tại: ' + r.current, r.reason && 'Lý do: ' + r.reason].filter(Boolean).join('\n');
      rows.push([r.code, fmt(r.createdAt), r.name, r.role, r.kind, r.tc, origin + r.url, r.device, r.title, r.steps, r.expected, actual, r.severity, r.images.map((i) => `${origin}/kiem-thu/anh/${i}`).join('\n'), r.status, r.techReply, r.ownerReply]);
    }
  }
  const csv = '﻿' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="bookstory-${name}.csv"` } });
}

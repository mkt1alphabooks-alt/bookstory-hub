import { NextResponse } from 'next/server';
import { currentUser } from '@/lib/session';
import { getMember, saveMember, STATUS } from '@/lib/members';

// Quản trị, kinh doanh duyệt hoặc ẩn hồ sơ tác giả tự đăng ký.
export async function PATCH(req) {
  const u = await currentUser();
  if (!u || (u.role !== 'quan-tri' && u.role !== 'kinh-doanh')) return NextResponse.json({ error: 'Không có quyền.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (!STATUS[b.status]) return NextResponse.json({ error: 'Trạng thái không hợp lệ.' }, { status: 400 });
  const prev = await getMember(String(b.slug || ''));
  if (!prev) return NextResponse.json({ error: 'Không tìm thấy hồ sơ.' }, { status: 404 });
  await saveMember(prev, { status: b.status }, u.u);
  return NextResponse.json({ ok: true });
}

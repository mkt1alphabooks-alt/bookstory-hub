import { NextResponse } from 'next/server';
import { createReport, SEVERITY } from '@/lib/qa';
import { testcases } from '@/data/testcases';

export const dynamic = 'force-dynamic';
const s = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Dữ liệu không hợp lệ.' }, { status: 400 }); }
  const kind = b.kind === 'Đề xuất' ? 'Đề xuất' : 'Lỗi';
  const name = s(b.name, 80), title = s(b.title, 160);
  if (!name || !title) return NextResponse.json({ error: 'Vui lòng điền người báo và mô tả ngắn.' }, { status: 400 });
  const imgs = Array.isArray(b.images) ? b.images.slice(0, 4) : [];
  const bufs = [];
  for (const d of imgs) {
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(d));
    if (!m) continue;
    const buf = Buffer.from(m[1], 'base64');
    if (buf.length > 1_800_000) return NextResponse.json({ error: 'Ảnh quá lớn.' }, { status: 413 });
    bufs.push(buf);
  }
  let url = s(b.url, 500);
  try { const u = new URL(url); url = u.pathname + u.search + u.hash; } catch { url = ''; }
  const rec = {
    kind, name, title,
    role: s(b.role, 40) || 'Khách',
    tc: testcases.some((t) => t.id === b.tc) ? b.tc : '',
    url, device: s(b.device, 200),
    steps: s(b.steps, 2000), expected: s(b.expected, 1500), actual: s(b.actual, 1500),
    current: s(b.current, 1500), reason: s(b.reason, 1500),
    severity: SEVERITY.includes(b.severity) ? b.severity : 'Trung bình',
  };
  try {
    const r = await createReport(rec, bufs);
    return NextResponse.json({ ok: true, code: r.code });
  } catch {
    return NextResponse.json({ error: 'Chưa lưu được, vui lòng thử lại.' }, { status: 500 });
  }
}

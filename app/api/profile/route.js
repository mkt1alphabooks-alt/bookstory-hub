import { NextResponse } from 'next/server';
import { isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';
import { canEdit, getProfile, LIMITS, SOCIALS } from '@/lib/profile';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);
const okUrl = (v) => { let s = clip(v, LIMITS.url); if (s && !/^https?:\/\//i.test(s) && /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(s)) s = `https://${s}`; s = s.replace(/^http:\/\//i, 'https://'); return /^https:\/\/[^\s]+$/i.test(s) ? s : ''; };
const okMail = (v) => { const s = clip(v, 120).replace(/^mailto:/i, ''); return /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(s) ? `mailto:${s}` : ''; };
const okImg = (v, max) => (typeof v === 'string' && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= max ? v : null);

export async function POST(req) {
  const b = await req.json().catch(() => null);
  const slug = String(b?.slug || '');
  if (!(await isAuthorSlug(slug))) return NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 });
  const u = await canEdit(slug);
  if (!u) return NextResponse.json({ error: 'Bạn cần đăng nhập đúng tài khoản để sửa hồ sơ này.' }, { status: 401 });
  const prev = await getProfile(slug);
  const data = {
    title: clip(b.title, LIMITS.title),
    quote: clip(b.quote, LIMITS.quote),
    bio: clip(b.bio, LIMITS.bio),
    backstory: clip(b.backstory, LIMITS.backstory),
    video: okUrl(b.video),
    audio: okUrl(b.audio),
    socials: Object.fromEntries(SOCIALS.map(([k]) => [k, k === 'email' ? okMail(b.socials?.[k]) : okUrl(b.socials?.[k])]).filter(([, v]) => v)),
  };
  // Ảnh: giữ ảnh cũ nếu không gửi ảnh mới.
  const { listRecords } = await import('@/lib/store');
  const last = (await listRecords(`profile/${slug}`).catch(() => []))[0]?.data || {};
  const av = b.avatarData === null ? null : okImg(b.avatarData, 200000) ?? last.avatarData ?? null;
  const cv = b.coverData === null ? null : okImg(b.coverData, 900000) ?? last.coverData ?? null;
  const cp = b.coverPos || {};
  const num = (v, a, z, d) => (Number.isFinite(+v) ? Math.min(z, Math.max(a, +v)) : d);
  data.coverPos = { x: num(cp.x, 0, 100, 50), y: num(cp.y, 0, 100, 50), z: num(cp.z, 1, 2.5, 1) };
  if (av) data.avatarData = av;
  if (cv) data.coverData = cv;
  if (!data.title) data.title = prev.title;
  try {
    await saveRecord(`profile/${slug}`, { id: newId(), createdAt: new Date().toISOString(), by: u.u, data });
  } catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

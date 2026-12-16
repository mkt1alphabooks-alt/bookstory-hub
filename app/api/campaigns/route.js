import { getAuthor } from '@/data/authors';
import { NextResponse } from 'next/server';
import { canEdit, isAuthorSlug } from '@/lib/profile';
import { saveRecord, newId } from '@/lib/store';
import { getPerson } from '@/lib/people';
import { PERKS, CAMPAIGN_KINDS, MIN_COPIES, MAX_COPIES, allOpenCampaigns } from '@/lib/authorContent';

const clip = (v, n) => String(v ?? '').trim().slice(0, n);
const day = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);

// Công khai: chiến dịch đang mở của một cuốn sách (dùng trên trang sách).
export async function GET(req) {
  const book = new URL(req.url).searchParams.get('book');
  const list = (await allOpenCampaigns()).filter((c) => !book || c.book === book);
  return NextResponse.json({ campaigns: list.map(({ id, slug, kind, bookTitle, threshold, copies, price, deadline, authorName }) => ({ id, slug, kind, bookTitle, threshold, copies, price, deadline, authorName })) });
}

async function guard(slug) {
  if (!(await isAuthorSlug(slug))) return [null, NextResponse.json({ error: 'Không tìm thấy tác giả.' }, { status: 404 })];
  const u = await canEdit(slug);
  if (!u) return [null, NextResponse.json({ error: 'Bạn cần đăng nhập đúng tài khoản tác giả.' }, { status: 401 })];
  return [u, null];
}

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || '');
  const [u, err] = await guard(slug); if (err) return err;
  const kind = CAMPAIGN_KINDS[b.kind] ? b.kind : null;
  const person = getPerson(slug);
  if (!person && !getAuthor(slug)) return NextResponse.json({ error: 'Đặt trước in sách dành cho tác giả đang làm sách cùng Alpha Books. Liên hệ htxb@alphabooks.vn để bắt đầu.' }, { status: 403 });
  const book = kind === 'tai-ban' ? String(b.book || '') : null;
  if (!kind) return NextResponse.json({ error: 'Chọn loại đặt trước.' }, { status: 400 });
  if (kind === 'tai-ban' && !(person?.books || []).includes(book)) return NextResponse.json({ error: 'Chọn một cuốn sách của bạn để tái bản.' }, { status: 400 });
  const title = kind === 'moi' ? clip(b.title, 140) : '';
  if (kind === 'moi' && title.length < 3) return NextResponse.json({ error: 'Nhập tên sách mới.' }, { status: 400 });
  const threshold = Math.round(Number(b.threshold));
  if (!(threshold >= MIN_COPIES && threshold <= MAX_COPIES)) return NextResponse.json({ error: `Mốc tối thiểu từ ${MIN_COPIES} đến ${MAX_COPIES} cuốn.` }, { status: 400 });
  const price = Math.round(Number(b.price));
  if (!(price >= 20000 && price <= 5000000)) return NextResponse.json({ error: 'Giá mỗi cuốn từ 20.000 đ đến 5.000.000 đ.' }, { status: 400 });
  const deadline = String(b.deadline || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deadline) || deadline < day(7) || deadline > day(120)) return NextResponse.json({ error: 'Hạn đặt trước từ 7 đến 120 ngày kể từ hôm nay.' }, { status: 400 });
  const perks = (Array.isArray(b.perks) ? b.perks : []).filter((p) => PERKS[p]);
  const rec = { id: newId(), createdAt: new Date().toISOString(), slug, kind, book, title, threshold, price, deadline, perks, note: clip(b.note, 1000), by: u.u, status: 'mo' };
  try { await saveRecord(`campaign/${slug}`, rec); } catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được, vui lòng thử lại.' }, { status: 500 }); }
  return NextResponse.json({ ok: true, id: rec.id });
}

export async function PATCH(req) {
  const b = await req.json().catch(() => ({}));
  const slug = String(b.slug || '');
  const [u, err] = await guard(slug); if (err) return err;
  const status = b.status === 'dong' ? 'dong' : 'mo';
  try { await saveRecord(`campaignmod/${slug}`, { id: newId(), createdAt: new Date().toISOString(), campaignId: String(b.id), set: { status }, by: u.u }); }
  catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}

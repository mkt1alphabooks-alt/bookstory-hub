import { NextResponse } from 'next/server';
import { currentUser } from '@/lib/session';
import { getPerson } from '@/lib/people';
import { isEmail, normEmail, newPassword, findAuthorAccount, writeAuthorAccount, verifyAuthor } from '@/lib/authorAccounts';

const isStaff = (u) => u && (u.role === 'quan-tri' || u.role === 'kinh-doanh');

// Alpha Books cấp tài khoản cho tác giả: trả về mật khẩu khởi tạo đúng một lần.
export async function POST(req) {
  const u = await currentUser();
  if (!isStaff(u)) return NextResponse.json({ error: 'Chỉ quản trị và kinh doanh được cấp tài khoản.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const email = normEmail(b.email), slug = String(b.slug || '');
  if (!isEmail(email)) return NextResponse.json({ error: 'Email chưa đúng.' }, { status: 400 });
  if (!getPerson(slug)) return NextResponse.json({ error: 'Chọn tác giả.' }, { status: 400 });
  const prev = await findAuthorAccount(email);
  if (prev && prev.slug !== slug && prev.active) return NextResponse.json({ error: `Email này đang gắn với ${prev.name}.` }, { status: 409 });
  const password = newPassword();
  try { await writeAuthorAccount({ email, slug, password, by: u.u, prev }); } catch (e) { console.error(e); return NextResponse.json({ error: 'Chưa lưu được.' }, { status: 500 }); }
  return NextResponse.json({ ok: true, email, password, name: getPerson(slug).name });
}

// Quản trị: cấp lại mật khẩu, khoá, mở khoá.
export async function PATCH(req) {
  const u = await currentUser();
  if (!isStaff(u)) return NextResponse.json({ error: 'Không có quyền.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const prev = await findAuthorAccount(b.email);
  if (!prev) return NextResponse.json({ error: 'Không tìm thấy tài khoản.' }, { status: 404 });
  const password = b.action === 'reset' ? newPassword() : null;
  const active = b.action === 'lock' ? false : b.action === 'unlock' ? true : prev.active;
  await writeAuthorAccount({ email: prev.email, slug: prev.slug, active, password, by: u.u, prev });
  return NextResponse.json({ ok: true, password });
}

// Tác giả tự đổi mật khẩu.
export async function PUT(req) {
  const u = await currentUser();
  if (!u?.email) return NextResponse.json({ error: 'Chỉ tài khoản tác giả đăng nhập bằng email mới đổi được mật khẩu ở đây.' }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const nw = String(b.next || '');
  if (nw.length < 8) return NextResponse.json({ error: 'Mật khẩu mới cần ít nhất 8 ký tự.' }, { status: 400 });
  const prev = await verifyAuthor(u.email, b.old);
  if (!prev) return NextResponse.json({ error: 'Mật khẩu hiện tại chưa đúng.' }, { status: 400 });
  await writeAuthorAccount({ email: prev.email, slug: prev.slug, active: true, password: nw, by: u.u, prev });
  return NextResponse.json({ ok: true });
}

import { NextResponse } from 'next/server';
import { isEmail, normEmail, findAuthorAccount, writeAuthorAccount, asUser } from '@/lib/authorAccounts';
import { MEMBER_LIMITS, freeSlug, saveMember } from '@/lib/members';
import { startSession } from '@/lib/session';

const clip = (v, n) => String(v || '').replace(/\r/g, '').trim().slice(0, n);

// Tác giả tự đăng ký: tạo hồ sơ (chờ Alpha Books duyệt mới hiện công khai) và tài khoản đăng nhập bằng email.
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true, next: '/' });
  const name = clip(b.name, MEMBER_LIMITS.name).replace(/\s+/g, ' ');
  const email = normEmail(b.email);
  const password = String(b.password || '');
  if (name.length < 3) return NextResponse.json({ error: 'Nhập họ tên đầy đủ (bút danh nếu bạn dùng bút danh).' }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ error: 'Email chưa đúng.' }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: 'Mật khẩu cần ít nhất 8 ký tự.' }, { status: 400 });
  if (!b.agree) return NextResponse.json({ error: 'Bạn cần đồng ý để Alpha Books hiển thị hồ sơ sau khi duyệt.' }, { status: 400 });
  if (await findAuthorAccount(email)) return NextResponse.json({ error: 'Email này đã có tài khoản. Hãy đăng nhập, hoặc nhắn Alpha Books nếu quên mật khẩu.' }, { status: 409 });
  try {
    const slug = await freeSlug(name);
    await saveMember(null, { slug, name, email, title: clip(b.title, MEMBER_LIMITS.title), bio: clip(b.bio, MEMBER_LIMITS.bio), book: clip(b.book, MEMBER_LIMITS.book), status: 'cho-duyet' }, email);
    const acc = await writeAuthorAccount({ email, slug, password, by: 'tu-dang-ky', name });
    await startSession(asUser(acc));
    return NextResponse.json({ ok: true, slug, next: '/lms?moi=1' });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Chưa lưu được, bạn thử lại sau ít phút.' }, { status: 500 });
  }
}
